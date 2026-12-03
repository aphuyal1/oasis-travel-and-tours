import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";

function nextDestination(searchParams) {
  const fromUrl = searchParams.get("from_url") || searchParams.get("returnTo") || "/admin";
  try {
    const parsed = new URL(fromUrl, window.location.origin);
    if (parsed.origin === window.location.origin) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || "/admin";
    }
  } catch {
    // fall through
  }
  return "/admin";
}

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const destination = useMemo(() => nextDestination(searchParams), [searchParams]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    base44.auth.me()
      .then((user) => {
        if (!live || !user) return;
        navigate(destination, { replace: true });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [destination, navigate]);

  const goAfterAuth = async () => {
    const user = await base44.auth.me();
    if (user?.role !== "admin") {
      setError("Signed in, but this account is not an admin. Ask the owner to invite this email as admin.");
      return;
    }
    navigate(destination, { replace: true });
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await base44.auth.loginViaEmailPassword(email.trim(), password);
      await goAfterAuth();
    } catch (err) {
      setError(err?.message || "Login failed. Check the email and password, or register this address first.");
    } finally {
      setBusy(false);
    }
  };

  const onRegister = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await base44.auth.register({ email: email.trim(), password });
      setMode("otp");
      setMessage("Check your email for a verification code, then enter it below.");
    } catch (err) {
      setError(err?.message || "Could not start registration.");
    } finally {
      setBusy(false);
    }
  };

  const onVerify = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await base44.auth.verifyOtp({ email: email.trim(), otpCode: otp.trim() });
      await base44.auth.loginViaEmailPassword(email.trim(), password);
      await goAfterAuth();
    } catch (err) {
      setError(err?.message || "Invalid or expired code. Request a new one.");
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = () => {
    base44.auth.loginWithProvider("google", destination);
  };

  return (
    <div className="login-gate">
      <div className="panel login-card">
        <p className="eyebrow">Editor desk</p>
        <h1 style={{ fontSize: 44, margin: "8px 0 12px" }}>Sign in to Oasis</h1>
        <p className="muted">
          Use an invited admin email. Google works for Gmail accounts. Email and password works after you register or accept the invite.
        </p>

        <div style={{ display: "grid", gap: 10, margin: "18px 0" }}>
          <button className="btn" type="button" onClick={onGoogle}>Continue with Google</button>
        </div>

        <div className="perforation" style={{ margin: "8px 0 16px" }} />

        {mode === "login" && (
          <form className="form" onSubmit={onLogin}>
            <label>Email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label>
            <label>Password<input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" /></label>
            <button className="btn" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in with email"}</button>
            <button className="btn ghost" type="button" onClick={() => setMode("register")}>Create password for this email</button>
          </form>
        )}

        {mode === "register" && (
          <form className="form" onSubmit={onRegister}>
            <label>Email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label>
            <label>Password<input type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" /></label>
            <button className="btn" type="submit" disabled={busy}>{busy ? "Sending code…" : "Send verification code"}</button>
            <button className="btn ghost" type="button" onClick={() => setMode("login")}>Back to sign in</button>
          </form>
        )}

        {mode === "otp" && (
          <form className="form" onSubmit={onVerify}>
            <label>Verification code<input required value={otp} onChange={(event) => setOtp(event.target.value)} autoComplete="one-time-code" /></label>
            <button className="btn" type="submit" disabled={busy}>{busy ? "Verifying…" : "Verify and enter admin"}</button>
            <button
              className="btn ghost"
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await base44.auth.resendOtp(email.trim());
                  setMessage("A new code was sent if this email still needs verification.");
                } catch (err) {
                  setError(err?.message || "Could not resend the code.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              Resend code
            </button>
          </form>
        )}

        {message && <p className="success" style={{ marginTop: 14 }}>{message}</p>}
        {error && <p style={{ marginTop: 14, color: "var(--clay)" }}>{error}</p>}

        <p style={{ marginTop: 18 }}>
          <Link to="/">Return to the site</Link>
        </p>
      </div>
    </div>
  );
}
