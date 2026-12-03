import { Link } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";

export default function Tickets() {
  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">International flights</p>
        <h1>Send your details. The desk quotes back.</h1>
        <p>
          There is no international flight search on this site. Fill the form with your cities, dates, and contacts —
          the inquiry goes straight to the admin portal for the Kathmandu desk.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link className="btn gold" to="/tickets/nepal">Search Nepal domestic flights</Link>
        </p>
      </header>

      <section className="detail" id="quote">
        <div>
          <div className="band" style={{ border: 0 }}>
            <article>
              <span>Inquiry only</span>
              <h2>Customer form</h2>
              <p>Your request appears under Admin → Inquiries. The desk replies with fare options before anyone pays.</p>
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
          intro="Search and choose airports for From and To, then send traveler details. The desk answers by email with honest options."
          origin="Kathmandu (KTM) · Tribhuvan International Airport"
        />
      </section>
    </main>
  );
}
