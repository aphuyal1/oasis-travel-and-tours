import { Link } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";

export default function Tickets() {
  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">International flights</p>
        <h1>Tell us where you are going.</h1>
        <p>
          Choose your airports, leave traveler details, and the Kathmandu desk will reply with baggage rules,
          change conditions, and honest fare options before anyone pays.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link className="btn gold" to="/tickets/nepal">Search Nepal domestic flights</Link>
        </p>
      </header>

      <section className="detail" id="quote">
        <div>
          <div className="band" style={{ border: 0 }}>
            <article>
              <span>Worldwide</span>
              <h2>A desk that answers</h2>
              <p>One conversation for the routing, the layover, and the ticket rules — written in plain language.</p>
            </article>
          </div>
          <ul className="checklist" style={{ marginTop: 8 }}>
            <li>One-way, return, and multi-city requests welcome.</li>
            <li>Kathmandu origins are our daily work; other origins are fine.</li>
            <li>Baggage and change rules come with the quote.</li>
            <li>Nothing is issued until you confirm.</li>
          </ul>
          <img src="/places/kathmandu.jpg" alt="Boudhanath stupa in Kathmandu" style={{ marginTop: 22, borderRadius: 24, height: 320, width: "100%", objectFit: "cover" }} />
        </div>
        <InquiryForm
          kind="ticket"
          title="International flight inquiry"
          intro="Search and choose airports for From and To, then send traveler details. We reply by email with clear options."
          origin="Kathmandu (KTM) · Tribhuvan International Airport"
        />
      </section>
    </main>
  );
}
