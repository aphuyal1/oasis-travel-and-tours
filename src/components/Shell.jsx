import { Link, NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import ReviewsSection from "@/components/ReviewsSection";
import { useSiteSettings } from "@/lib/useContent";

function DefaultMark() {
  return (
    <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke="#1f93d2" strokeWidth="5" />
      <path d="M14 40c8-2 14-14 22-20 6 8 10 14 16 18-8 2-16 4-24 4-6 0-10-1-14-2z" fill="#7fbf2e" />
      <path d="M18 42c6 0 12 1 18 1s10 0 14-1c-3 4-10 7-18 7s-13-3-14-7z" fill="#1f93d2" />
    </svg>
  );
}

export default function Shell() {
  const [open, setOpen] = useState(false);
  const { settings } = useSiteSettings();
  const close = () => setOpen(false);
  const shortName = settings.short_name || "Oasis";
  const companyName = settings.company_name || "Oasis Holidays Travels & Tours Pvt. Ltd.";
  const logo = settings.logo_url || "/logo.jpg";

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brand" onClick={close} aria-label={companyName}>
            {logo ? (
              <img className="mark-image" src={logo} alt={companyName} />
            ) : (
              <DefaultMark />
            )}
          </Link>
          <button className="nav-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
            Menu
          </button>
          <nav className={open ? "nav open" : "nav"}>
            <NavLink to="/tickets" onClick={close}>International</NavLink>
            <NavLink to="/tickets/nepal" onClick={close}>Domestic</NavLink>
            <NavLink to="/cars" onClick={close}>Car rental</NavLink>
            <NavLink to="/journeys" onClick={close}>Packages</NavLink>
            <NavLink to="/journal" onClick={close}>Journal</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
            <NavLink to="/contact" onClick={close}>Contact</NavLink>
            <Link to={{ pathname: "/", hash: "book" }} className="btn small" onClick={close}>Book flights</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <ReviewsSection />
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <img className="footer-logo" src={logo} alt={companyName} />
            <h3>{companyName}</h3>
            <p>{settings.footer_blurb}</p>
            {(settings.facebook_url || settings.instagram_url || settings.tiktok_url || settings.google_reviews_url) ? (
              <div className="footer-social">
                {settings.facebook_url ? <a href={settings.facebook_url} target="_blank" rel="noreferrer">Facebook</a> : null}
                {settings.instagram_url ? <a href={settings.instagram_url} target="_blank" rel="noreferrer">Instagram</a> : null}
                {settings.tiktok_url ? <a href={settings.tiktok_url} target="_blank" rel="noreferrer">TikTok</a> : null}
                {settings.google_reviews_url ? <a href={settings.google_reviews_url} target="_blank" rel="noreferrer">Google</a> : null}
              </div>
            ) : null}
          </div>
          <div>
            <h3>Visit</h3>
            <p>
              {settings.address}<br />
              {settings.hours}<br />
              {settings.email}
              {settings.phone ? <><br />{settings.phone}</> : null}
            </p>
          </div>
          <div>
            <h3>Desk</h3>
            <ul>
              <li><Link to="/tickets">International flights</Link></li>
              <li><Link to="/tickets/nepal">Nepal domestic + QR pay</Link></li>
              <li><a href="https://sajilorental.com/" target="_blank" rel="noreferrer">Sajilo Rental</a></li>
              <li><Link to="/cars">Car rental partner</Link></li>
              <li><Link to="/journeys">Tour packages</Link></li>
              <li><Link to="/journal">News and articles</Link></li>
              <li><Link to="/about">Founder and chief executive</Link></li>
              <li><Link to="/admin">Editor sign-in</Link></li>
            </ul>
          </div>
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} {companyName}, {settings.city || "Kathmandu"}.</span>
          <span>Land packages can be priced in US dollars or Nepalese rupees (NRs). International airfare is quoted separately unless noted.</span>
        </div>
      </footer>
    </>
  );
}
