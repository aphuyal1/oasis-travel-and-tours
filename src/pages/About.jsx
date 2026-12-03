import { company } from "@/data/library";
import { useLeaders } from "@/lib/useContent";

export default function About() {
  const leaders = useLeaders();
  return (
    <main>
      <header className="wrap page-hero">
        <p className="eyebrow">{company.city}, {company.country}</p>
        <h1>A travel house with a desk that still picks up.</h1>
        <p>
          Oasis Travel and Tours is a Kathmandu company. We issue air tickets for journeys around the world, and we sell land packages through Nepal’s valleys, wildlife parks, and pilgrimage sites, plus Thailand, Malaysia, Singapore, and Dubai. The work is personal on purpose: fewer departures, clearer notes, and someone who knows which Lukla flight is worth waiting for.
        </p>
      </header>
      <section className="wrap section" style={{ paddingTop: 20 }}>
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
        <p className="muted" style={{ marginTop: 18 }}>
          These founder and chief executive profiles are the opening portraits for the site. Replace the names, biographies, and photographs from the editor desk whenever the real introductions are ready.
        </p>
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="band">
          <article>
            <span>Office</span>
            <h2>{company.address}</h2>
            <p>{company.hours}</p>
          </article>
          <article>
            <span>Write</span>
            <h2>{company.email}</h2>
            <p>Fares, permits, and changes all come back to the same inbox.</p>
          </article>
          <article>
            <span>Promise</span>
            <h2>Plain rules.</h2>
            <p>If a date is tight or a fare is brittle, we say that before you pay.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
