import { Link } from "react-router-dom";
import { money, renderEmphasized } from "@/data/library";
import { useJourneys, useLeaders, useSiteSettings, useStories } from "@/lib/useContent";

export default function Home() {
  const { items: journeys } = useJourneys();
  const { items: stories } = useStories();
  const leaders = useLeaders();
  const { settings } = useSiteSettings();
  const featured = journeys.filter((item) => item.featured).slice(0, 3);
  const lowest = featured.concat(journeys).find((item) => item.price_from != null);
  const mosaic = [
    journeys.find((item) => item.slug === "everest-base-camp"),
    journeys.find((item) => item.slug === "thailand-bangkok-gulf"),
    journeys.find((item) => item.slug === "dubai-desert-skyline"),
    journeys.find((item) => item.slug === "pokhara-lakes"),
    journeys.find((item) => item.slug === "singapore-unhurried"),
  ].filter(Boolean);

  return (
    <main>
      <section className="wrap hero">
        <div>
          <p className="eyebrow">{settings.hero_eyebrow || `${settings.city} · ${settings.country}`}</p>
          <h1>
            {renderEmphasized(settings.hero_title).map((part, index) => (
              part.em ? <em key={index}>{part.text}</em> : <span key={index}>{part.text}</span>
            ))}
          </h1>
          <p className="lede">{settings.hero_lede}</p>
          <div className="hero-actions">
            <Link className="btn" to="/tickets">Worldwide tickets</Link>
            <Link className="btn gold" to="/tickets/nepal">Nepal flights</Link>
            <Link className="btn ghost" to="/journeys">Tour packages</Link>
          </div>
          <div className="hero-note">
            <div><strong>Ticketing first</strong>Worldwide and Nepal domestic fares</div>
            <div><strong>Then packages</strong>Nepal treks and warm-country weeks</div>
            <div><strong>One desk</strong>Fare rules explained before payment</div>
          </div>
        </div>
        <div className="hero-frame">
          <img src={settings.hero_image_url || "/places/hero.jpg"} alt="Travel photograph for Oasis Travel and Tours" />
          <aside className="ticket">
            <header><span>{settings.city || "Kathmandu"} desk</span><span>KTM</span></header>
            <strong>{settings.ticket_card_title}</strong>
            <p>{settings.ticket_card_text}</p>
            <div className="perforation" />
            <p>
              {lowest
                ? <>Tour packages from {money(lowest.price_from, lowest.currency)}. Air tickets quoted beside them, not hidden inside them.</>
                : "Tour packages priced in USD or NRs. Air tickets quoted beside them."}
            </p>
          </aside>
        </div>
      </section>

      <section className="section ticketing-first">
        <div className="wrap">
          <div className="section-head">
            <h2>Ticketing comes first.</h2>
            <p>Start with the fare. Worldwide routings from Kathmandu, plus Nepal domestic sectors timed to a trek or a family visit.</p>
          </div>
          <div className="ticket-lanes">
            <article className="ticket-lane">
              <span className="eyebrow">01 · Worldwide</span>
              <h3>Air tickets anywhere the route makes sense</h3>
              <p>One-way, return, student, family, and multi-city tickets. Baggage, change rules, and connection times come with the quote.</p>
              <ul className="checklist">
                <li>Kathmandu origins every day; other origins when the trip needs them.</li>
                <li>Thailand, Malaysia, Singapore, Dubai, and farther on one conversation.</li>
                <li>Nothing issued until the fare note is clear.</li>
              </ul>
              <Link className="btn" to="/tickets">Open worldwide ticketing</Link>
            </article>
            <article className="ticket-lane">
              <span className="eyebrow">02 · Nepal domestic</span>
              <h3>Flights across Nepal with live or desk pricing</h3>
              <p>Search Kathmandu, Pokhara, Biratnagar, Bhairahawa, Lukla, and more. Airline API keys power live fares; desk rates stay published until then.</p>
              <ul className="checklist">
                <li>Sector search with date and traveler count.</li>
                <li>Select a flight and send it straight to the desk.</li>
                <li>Mountain sectors noted for weather and weight.</li>
              </ul>
              <Link className="btn gold" to="/tickets/nepal">Search Nepal flights</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Then the travel and tour packages.</h2>
            <p>Nepal treks and valley days, plus Thailand, Malaysia, Singapore, and Dubai — land priced in USD or NRs, tickets quoted beside the plan.</p>
          </div>
          <div className="band">
            <article>
              <span>Nepal</span>
              <h2>Trails and valleys</h2>
              <p>Everest, Annapurna, Mustang, Pokhara, Chitwan, Lumbini, and the Kathmandu Valley.</p>
            </article>
            <article>
              <span>Abroad</span>
              <h2>Warm weeks</h2>
              <p>Thailand, Malaysia, Singapore, and Dubai with hotels that match the flight times.</p>
            </article>
            <article>
              <span>Together</span>
              <h2>Ticket + land</h2>
              <p>The same desk that prices the package can issue the air ticket that gets you there.</p>
            </article>
          </div>
          <div className="mosaic" style={{ marginTop: 28 }}>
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
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Featured tour packages.</h2>
            <Link className="btn ghost" to="/journeys">All packages</Link>
          </div>
          <div className="cards">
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
