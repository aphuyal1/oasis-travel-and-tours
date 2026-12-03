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
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let live = true;
    base44.auth.me()
      .then((user) => {
        if (!live || !user) {
          setChecking(false);
          return;
        }
        if (user.role !== "admin") {
          setError("Signed in, but this Google account is not an admin. Ask the owner to invite this email as admin.");
          setChecking(false);
          return;
        }
        navigate(destination, { replace: true });
      })
      .catch(() => {
        if (live) setChecking(false);
      });
    return () => {
      live = false;
    };
  }, [destination, navigate]);

  return (
    <div className="login-gate">
      <div className="panel login-card">
        <p className="eyebrow">Editor desk</p>
        <h1 style={{ fontSize: 44, margin: "8px 0 12px" }}>Sign in to Oasis</h1>
        <p className="muted">
          Admin access uses Google only. Sign in with an invited admin Google account.
        </p>

        {checking ? (
          <p>Checking your session…</p>
        ) : (
          <div style={{ display: "grid", gap: 10, margin: "18px 0" }}>
            <button
              className="btn"
              type="button"
              onClick={() => base44.auth.loginWithProvider("google", destination)}
            >
              Continue with Google
            </button>
          </div>
        )}

        {error && <p style={{ marginTop: 14, color: "var(--clay)" }}>{error}</p>}

        <p style={{ marginTop: 18 }}>
          <Link to="/">Return to the site</Link>
        </p>
      </div>
    </div>
  );
}
