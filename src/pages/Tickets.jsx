import { Link } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";

export default function Tickets() {
  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Worldwide ticketing</p>
        <h1>A fare you can actually use.</h1>
        <p>
          The Kathmandu desk issues tickets for routes around the world: simple returns, student travel, family groups, and multi-city trips that continue through Thailand, Malaysia, Singapore, Dubai, or farther. You receive the baggage, the change penalty, and the connection time before anyone takes payment.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link className="btn" to="/tickets/nepal">Search Nepal domestic flights</Link>
        </p>
      </header>
      <section className="detail">
        <div>
          <div className="band" style={{ border: 0 }}>
            <article>
              <span>Routes</span>
              <h2>Any city pair</h2>
              <p>Kathmandu origins are our daily work. Other origins are welcome when the trip passes through Nepal or our partner desks.</p>
            </article>
          </div>
          <ul className="checklist" style={{ marginTop: 8 }}>
            <li>One-way, return, and open-jaw tickets.</li>
            <li>Domestic Nepal sectors timed to a trek, not against it.</li>
            <li>Group names held together when the airline allows.</li>
            <li>A written note if the cheap fare has a harsh layover.</li>
          </ul>
          <img src="/places/kathmandu.jpg" alt="Boudhanath stupa in Kathmandu" style={{ marginTop: 22, borderRadius: 24, height: 320, width: "100%", objectFit: "cover" }} />
        </div>
        <InquiryForm
          kind="ticket"
          title="Tell the desk the cities."
          intro="Two or three honest options come back by email. Nothing is issued until you confirm."
        />
      </section>
    </main>
  );
}
