import { Link, NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { company } from "@/data/library";

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M8 46 L24 24 L32 34 L42 16 L56 46 Z" fill="#e6d3a4" />
      <circle cx="48" cy="15" r="4" fill="#f8f4ec" />
    </svg>
  );
}

export default function Shell() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brand" onClick={close}>
            <Mark />
            <span className="brand-name">
              Oasis
              <small>Travel and Tours</small>
            </span>
          </Link>
          <button className="nav-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
            Menu
          </button>
          <nav className={open ? "nav open" : "nav"}>
            <NavLink to="/journeys" onClick={close}>Journeys</NavLink>
            <NavLink to="/tickets" onClick={close}>Tickets</NavLink>
            <NavLink to="/journal" onClick={close}>Journal</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
            <NavLink to="/contact" onClick={close}>Contact</NavLink>
            <Link to="/tickets" className="btn small" onClick={close}>Plan a trip</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <h3>Oasis Travel and Tours</h3>
            <p>
              A Kathmandu house for worldwide air tickets and journeys through Nepal, Thailand, Malaysia, Singapore, and Dubai.
              The mountains stay on the itinerary. The fare rules stay in plain language.
            </p>
          </div>
          <div>
            <h3>Visit</h3>
            <p>
              {company.address}<br />
              {company.hours}<br />
              {company.email}
            </p>
          </div>
          <div>
            <h3>Desk</h3>
            <ul>
              <li><Link to="/tickets">Worldwide ticketing</Link></li>
              <li><Link to="/journeys">Nepal and world journeys</Link></li>
              <li><Link to="/journal">News and articles</Link></li>
              <li><Link to="/about">Founder and chief executive</Link></li>
              <li><Link to="/admin">Editor sign-in</Link></li>
            </ul>
          </div>
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} Oasis Travel and Tours, Kathmandu.</span>
          <span>Land packages are quoted in US dollars and do not include international airfare unless the note says so.</span>
        </div>
      </footer>
    </>
  );
}
