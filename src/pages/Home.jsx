import { Link } from "react-router-dom";
import FlightSearchPanel from "@/components/FlightSearchPanel";
import { money, renderEmphasized } from "@/data/library";
import { sajiloRental } from "@/data/payment";
import { useJourneys, useLeaders, useSiteSettings, useStories } from "@/lib/useContent";

export default function Home() {
  const { items: journeys } = useJourneys();
  const { items: stories } = useStories();
  const leaders = useLeaders();
  const { settings } = useSiteSettings();
  const featured = journeys.filter((item) => item.featured).slice(0, 3);
  const mosaic = [
    journeys.find((item) => item.slug === "everest-base-camp"),
    journeys.find((item) => item.slug === "thailand-bangkok-gulf"),
    journeys.find((item) => item.slug === "dubai-desert-skyline"),
    journeys.find((item) => item.slug === "pokhara-lakes"),
    journeys.find((item) => item.slug === "singapore-unhurried"),
  ].filter(Boolean);

  return (
    <main>
      <section className="flight-hero" id="book">
        <div className="wrap flight-hero-inner">
          <div className="flight-hero-copy">
            <p className="eyebrow">{settings.hero_eyebrow || `${settings.city} · ${settings.country}`}</p>
            <h1>
              {renderEmphasized(settings.hero_title).map((part, index) => (
                part.em ? <em key={index}>{part.text}</em> : <span key={index}>{part.text}</span>
              ))}
            </h1>
            <p className="lede">{settings.hero_lede}</p>
            <div className="hero-note">
              <div><strong>International</strong>Inquiry form only → admin portal</div>
              <div><strong>Domestic</strong>Search Nepal cities only</div>
              <div><strong>Pay by QR</strong>After you select a domestic fare</div>
            </div>
          </div>
          <FlightSearchPanel defaultMode="international" />
        </div>
      </section>

      <section className="section ticketing-first">
        <div className="wrap">
          <div className="section-head">
            <h2>Two ways to book a flight.</h2>
            <p>International is a customer form that creates an admin inquiry. Domestic is a Nepal-only fare search with QR payment after you select a flight.</p>
          </div>
          <div className="ticket-lanes">
            <article className="ticket-lane">
              <span className="eyebrow">International</span>
              <h3>No search — just the inquiry form.</h3>
              <p>Name, contacts, cities, and dates go to Admin → Inquiries. The desk quotes back before anyone pays.</p>
              <Link className="btn" to="/tickets">Open international form</Link>
            </article>
            <article className="ticket-lane">
              <span className="eyebrow">Domestic Nepal</span>
              <h3>Search Nepal airports only.</h3>
              <p>Kathmandu, Pokhara, Lukla, and other Nepal cities. Select a fare, pay by Siddhartha QR, then confirm details.</p>
              <Link className="btn gold" to="/tickets/nepal">Search Nepal flights</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section car-rental-band" style={{ paddingTop: 0 }}>
        <div className="wrap car-rental-panel">
          <div>
            <p className="eyebrow">Partner · {sajiloRental.partner}</p>
            <h2>Car rental across Nepal.</h2>
            <p className="lede" style={{ marginTop: 12 }}>{sajiloRental.tagline}</p>
            <p className="muted">{sajiloRental.blurb}</p>
            <p className="muted" style={{ marginTop: 10 }}>{sajiloRental.coverage}</p>
            <div className="car-page-actions" style={{ marginTop: 18 }}>
              <a className="btn car-page-cta" href={sajiloRental.url} target="_blank" rel="noreferrer">
                Visit Sajilo Rental
              </a>
              <Link className="btn ghost" to="/cars">Partner page</Link>
            </div>
          </div>
          <div className="car-grid">
            {sajiloRental.vehicles.map((vehicle) => (
              <article key={vehicle.name}>
                <strong>{vehicle.name}</strong>
                <p>{vehicle.note}</p>
                <span>
                  {vehicle.with_driver ? "With driver" : ""}
                  {vehicle.with_driver && vehicle.self_drive ? " · " : ""}
                  {vehicle.self_drive ? "Self-drive" : ""}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Travel and tour packages.</h2>
            <p>After the ticket, land plans through Nepal and warm-country weeks — priced in USD or NRs.</p>
          </div>
          <div className="mosaic">
            {mosaic.map((place) => (
              <Link key={place.slug} to={`/journeys/${place.slug}`}>
                <img src={place.image_url} alt={place.place} />
                <div>
                  <span>{place.country}</span>
                  <strong>{place.place}</strong>
                </div>
              </Link>
            ))}
          </div>
          <div className="cards" style={{ marginTop: 28 }}>
            {featured.map((item) => (
              <Link className="card" key={item.slug} to={`/journeys/${item.slug}`}>
                <img src={item.image_url} alt="" />
                <div className="body">
                  <div className="meta"><span>{item.country}</span><span>{item.days} days</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="price">{money(item.price_from, item.currency)} <small>land from · {item.currency === "NPR" ? "NRs" : "USD"}</small></div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            <Link className="btn ghost" to="/journeys">All packages</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap split">
          <div>
            <p className="eyebrow">The house</p>
            <h2 style={{ fontSize: "clamp(36px, 4vw, 56px)", margin: "10px 0 12px" }}>A founder who still reads the hard itineraries, and a chief executive who still reads the fare rules.</h2>
            <p className="muted">Oasis is run from Kathmandu. One of them plans the trail. The other will not issue a ticket until the rules are readable.</p>
            <Link className="btn" to="/about" style={{ marginTop: 16 }}>Meet them</Link>
          </div>
          <div className="portrait-row">
            {leaders.map((person) => (
              <article className="portrait" key={person.role}>
                <img src={person.photo_url} alt={person.full_name} />
                <div>
                  <span>{person.role}</span>
                  <h3>{person.full_name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>From the journal.</h2>
            <Link className="btn ghost" to="/journal">News and articles</Link>
          </div>
          <div className="journal-list">
            {stories.filter((story) => !story.archived).slice(0, 3).map((story) => (
              <Link className="journal-row" key={story.slug} to={`/journal/${story.slug}`}>
                <img src={story.image_url} alt="" />
                <div>
                  <div className="kind">{story.kind}</div>
                  <h3 style={{ fontSize: 28, marginTop: 4 }}>{story.title}</h3>
                  <p className="muted" style={{ margin: "6px 0 0" }}>{story.summary}</p>
                </div>
                <span className="muted">Read</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
