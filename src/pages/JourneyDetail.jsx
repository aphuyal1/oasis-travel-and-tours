import { Link, useParams } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";
import { lines, money, paragraphs } from "@/data/library";
import { useJourneys } from "@/lib/useContent";

export default function JourneyDetail() {
  const { slug } = useParams();
  const { items, ready } = useJourneys();
  const journey = items.find((item) => item.slug === slug);

  if (!journey) {
    return (
      <main className="wrap page-hero">
        <h1>{ready ? "That journey is not on the list." : "Looking up the journey…"}</h1>
        <Link className="btn" to="/journeys">Back to journeys</Link>
      </main>
    );
  }

  return (
    <main className="wrap" style={{ paddingTop: 28 }}>
      <p className="eyebrow">{journey.country} · {journey.days} days</p>
      <h1 style={{ fontSize: "clamp(42px, 6vw, 72px)", maxWidth: "16ch", margin: "8px 0 18px" }}>{journey.title}</h1>
      <div className="detail">
        <div>
          <img className="cover" src={journey.image_url} alt={journey.place} />
          <div className="prose">
            {paragraphs(journey.story).map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
          </div>
          <div className="form-row">
            <div>
              <h2 style={{ fontSize: 32, marginBottom: 10 }}>Along the way</h2>
              <ul className="checklist">{lines(journey.highlights).map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h2 style={{ fontSize: 32, marginBottom: 10 }}>Included</h2>
              <ul className="checklist">{lines(journey.includes).map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
        <div>
          <div className="panel" style={{ marginBottom: 14 }}>
            <div className="meta"><span>{journey.place}</span><span>{journey.season}</span></div>
            <div className="price" style={{ fontSize: 36 }}>{money(journey.price_from, journey.currency)}</div>
            <p className="muted">
              Land package from, per person, in {journey.currency === "NPR" ? "Nepalese rupees (NRs)" : "US dollars"}.
              International airfare is quoted separately by the Kathmandu desk.
            </p>
          </div>
          <InquiryForm
            kind="journey"
            journeyTitle={journey.title}
            destination={journey.place}
            title="Ask to hold these dates."
            intro="Share a window of dates. We reply with availability, the permit notes, and a fare if you want the flights in the same plan."
          />
        </div>
      </div>
    </main>
  );
}
