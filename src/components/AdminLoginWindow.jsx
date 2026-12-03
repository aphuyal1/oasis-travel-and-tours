import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useSiteSettings } from "@/lib/useContent";

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.2 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.2 6.1 29.3 4 24 4 16.3 4 9.6 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.2 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l.1.1 6.2 5.2C39.2 37.1 44 32 44 24c0-1.2-.1-2.3-.4-3.5z" />
    </svg>
  );
}

export default function AdminLoginWindow({
  status = "ready",
  error = "",
  destination = "/admin",
  onGoogle,
}) {
  const { settings } = useSiteSettings();
  const companyName = settings.company_name || "Oasis Travel and Tours";
  const shortName = settings.short_name || "Oasis";
  const hero = settings.hero_image_url || "/places/hero.jpg";
  const logo = settings.logo_url || "/logo.jpg";

  const startGoogle = () => {
    if (onGoogle) onGoogle();
    else base44.auth.loginWithProvider("google", destination);
  };

  return (
    <div className="admin-login">
      <div className="admin-login-shell">
        <aside className="admin-login-visual" style={{ backgroundImage: `url(${hero})` }}>
          <div className="admin-login-visual-shade">
            <p className="eyebrow" style={{ color: "var(--gold-soft)" }}>Kathmandu desk</p>
            <h1>{shortName}</h1>
            <p>Edit journeys, reviews, logos, and the landing page from one quiet room.</p>
          </div>
        </aside>

        <section className="admin-login-panel">
          <div className="admin-login-brand">
            {logo ? (
              <img src={logo} alt="" className="admin-login-logo" />
            ) : (
              <span className="admin-login-mark" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#1f93d2" strokeWidth="5" />
                  <path d="M14 40c8-2 14-14 22-20 6 8 10 14 16 18-8 2-16 4-24 4-6 0-10-1-14-2z" fill="#7fbf2e" />
                </svg>
              </span>
            )}
            <div>
              <p className="eyebrow">Editor desk</p>
              <h2>{companyName}</h2>
            </div>
          </div>

          <h3>Welcome back</h3>
          <p className="admin-login-copy">
            Sign in with Google to manage the site. Only invited admin accounts can enter.
          </p>

          {status === "loading" && <p className="admin-login-status">Checking your session…</p>}
          {status === "offline" && (
            <p className="admin-login-status">The desk opens after Base44 is connected.</p>
          )}
          {status === "forbidden" && (
            <p className="admin-login-status warn">
              This Google account is signed in, but it is not an admin yet.
            </p>
          )}

          {(status === "ready" || status === "signedout") && (
            <button className="admin-google-btn" type="button" onClick={startGoogle}>
              <GoogleMark />
              <span>Continue with Google</span>
            </button>
          )}

          {status === "forbidden" && (
            <button
              className="admin-google-btn secondary"
              type="button"
              onClick={() => base44.auth.logout(`/login?from_url=${encodeURIComponent(destination)}`)}
            >
              Sign out and try another Google account
            </button>
          )}

          {error ? <p className="admin-login-status warn">{error}</p> : null}

          <div className="admin-login-foot">
            <span>Invited admins only</span>
            <Link to="/">Back to the public site</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
