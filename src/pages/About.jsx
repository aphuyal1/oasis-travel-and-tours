import { Link } from "react-router-dom";
import { aboutContent, company } from "@/data/library";
import { useLeaders, useSiteSettings } from "@/lib/useContent";

export default function About() {
  const leaders = useLeaders();
  const { settings } = useSiteSettings();
  const name = settings.company_name || company.name;

  return (
    <main>
      <header className="wrap page-hero">
        <p className="eyebrow">{settings.city}, {settings.country}</p>
        <h1>{name}</h1>
        <p className="about-tagline">{aboutContent.tagline}</p>
        <p>{settings.about_intro || aboutContent.story.join(" ")}</p>
      </header>

      <section className="wrap section about-story" style={{ paddingTop: 12 }}>
        <div className="about-prose">
          {aboutContent.story.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>Our travel services</h2>
          <p>Ticketing, packages, visas, hotels, trekking, cars, and corporate travel — planned from one Kathmandu desk.</p>
        </div>
        <div className="about-services">
          {aboutContent.services.map((service) => (
            <article key={service.title}>
              <strong>{service.title}</strong>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <div className="about-service-links">
          <Link className="btn" to="/tickets">International tickets</Link>
          <Link className="btn gold" to="/tickets/nepal">Nepal flights</Link>
          <Link className="btn ghost" to="/journeys">Tour packages</Link>
          <Link className="btn ghost" to="/cars">Car rental</Link>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 10 }}>
        <div className="about-split">
          <div>
            <p className="eyebrow">Why choose Oasis</p>
            <h2>Personal help. Clear rules. Dependable arrangements.</h2>
            <p className="muted">
              Customer satisfaction sits at the center of the work. Different travelers bring different budgets and expectations —
              so we answer plainly, price competitively, and stay reachable from planning through documentation and departure.
            </p>
            <ul className="checklist about-why">
              {aboutContent.why.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="about-vision-card">
            <article>
              <span>Vision</span>
              <p>{aboutContent.vision}</p>
            </article>
            <article>
              <span>Mission</span>
              <p>{aboutContent.mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 10 }}>
        <div className="section-head">
          <h2>The people behind the desk</h2>
          <p>A founder who still reads hard itineraries, and a chief executive who still reads the fare rules.</p>
        </div>
        <div className="portrait-row">
          {leaders.map((person) => (
            <article key={person.full_name} className="card" style={{ background: "var(--forest)", color: "var(--paper)" }}>
              <img src={person.photo_url} alt={`Portrait of ${person.full_name}`} style={{ height: 460, objectPosition: "center 15%" }} />
              <div className="body">
                <span style={{ letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--gold-soft)", fontSize: 12 }}>{person.role}</span>
                <h2 style={{ fontSize: 40 }}>{person.full_name}</h2>
                <p style={{ color: "rgba(248,244,236,0.82)" }}>{person.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="band">
          <article>
            <span>Office</span>
            <h2>{settings.address || company.address}</h2>
            <p>{settings.hours || company.hours}</p>
          </article>
          <article>
            <span>Write</span>
            <h2>{settings.email || company.email}</h2>
            <p>{settings.phone || "Tickets, packages, visas, and group travel — one inbox."}</p>
          </article>
          <article>
            <span>Promise</span>
            <h2>Your journey, our commitment.</h2>
            <p>{aboutContent.closing}</p>
          </article>
        </div>
      </section>
    </main>
  );
}
