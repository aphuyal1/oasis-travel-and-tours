import { Link } from "react-router-dom";
import { money } from "@/data/library";
import { useJourneys, useLeaders, useStories } from "@/lib/useContent";

export default function Home() {
  const { items: journeys } = useJourneys();
  const { items: stories } = useStories();
  const leaders = useLeaders();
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
      <section className="wrap hero">
        <div>
          <p className="eyebrow">Kathmandu · Nepal</p>
          <h1>Tickets for the world. <em>Journeys</em> with room to breathe.</h1>
          <p className="lede">
            Oasis Travel and Tours writes air tickets from Nepal to anywhere the route makes sense, and designs slower trips through the Himalaya, Thailand, Malaysia, Singapore, and Dubai.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/tickets">Ask for a fare</Link>
            <Link className="btn ghost" to="/journeys">See the journeys</Link>
          </div>
          <div className="hero-note">
            <div><strong>Worldwide</strong>One desk for the whole routing</div>
            <div><strong>Nepal first</strong>Treks, valleys, and the lowland</div>
            <div><strong>Four abroad</strong>Warmth when Kathmandu turns cool</div>
          </div>
        </div>
        <div className="hero-frame">
          <img src="/places/hero.jpg" alt="Prayer flags above a Himalayan valley" />
          <aside className="ticket">
            <header><span>Kathmandu desk</span><span>KTM</span></header>
            <strong>Anywhere, explained.</strong>
            <p>Fares with the baggage, the change rule, and a person who answers.</p>
            <div className="perforation" />
            <p>Land journeys from {money(280)}. International airfare quoted beside them, not hidden inside them.</p>
          </aside>
        </div>
      </section>

      <section className="wrap">
        <div className="band">
          <article>
            <span>01</span>
            <h2>Ticketing</h2>
            <p>One-way, return, and multi-city tickets from Kathmandu, including the domestic flight that has to meet a trek.</p>
          </article>
          <article>
            <span>02</span>
            <h2>Nepal</h2>
            <p>Everest, Annapurna, Mustang, Pokhara, Chitwan, Lumbini, and the Kathmandu Valley, paced by people who live here.</p>
          </article>
          <article>
            <span>03</span>
            <h2>Beyond</h2>
            <p>Thailand, Malaysia, Singapore, and Dubai, with hotels and flight times agreed before the ticket is issued.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Places we keep returning to.</h2>
            <p>A short map of the house style: high trails, a lake, and four cities that Kathmandu travelers actually ask for.</p>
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
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Journeys with the days left in.</h2>
            <Link className="btn ghost" to="/journeys">All journeys</Link>
          </div>
          <div className="cards">
            {featured.map((item) => (
              <Link className="card" key={item.slug} to={`/journeys/${item.slug}`}>
                <img src={item.image_url} alt="" />
                <div className="body">
                  <div className="meta"><span>{item.country}</span><span>{item.days} days</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="price">{money(item.price_from)} <small>land from</small></div>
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
            {stories.slice(0, 3).map((story) => (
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
