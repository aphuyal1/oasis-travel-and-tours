import { Link, useSearchParams } from "react-router-dom";
import FlightSearchPanel from "@/components/FlightSearchPanel";
import InquiryForm from "@/components/InquiryForm";

export default function Tickets() {
  const [params] = useSearchParams();
  const from = params.get("from") || "Kathmandu";
  const to = params.get("to") || "";
  const date = params.get("date") || "";
  const returnDate = params.get("return_date") || "";
  const travelers = params.get("travelers") || "1";
  const trip = params.get("trip") || "oneway";
  const legsRaw = params.get("legs");
  let legsNote = "";
  if (trip === "multicity" && legsRaw) {
    try {
      const legs = JSON.parse(legsRaw);
      legsNote = legs
        .filter((leg) => leg.from || leg.to)
        .map((leg, index) => `Leg ${index + 1}: ${leg.from || "?"} → ${leg.to || "?"} on ${leg.date || "TBC"}`)
        .join("; ");
    } catch {
      legsNote = "";
    }
  }

  return (
    <main style={{ paddingBottom: 72 }}>
      <header className="wrap page-hero">
        <p className="eyebrow">International flights</p>
        <h1>Send your cities and details. We quote before anyone pays.</h1>
        <p>
          International bookings collect your route and customer information for the Kathmandu desk.
          You receive baggage, change rules, and connection times before a ticket is issued. Nepal domestic search and QR payment live on a separate page.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link className="btn gold" to="/tickets/nepal">Nepal domestic + QR pay</Link>
        </p>
      </header>

      <section className="wrap" style={{ marginBottom: 28 }}>
        <FlightSearchPanel defaultMode="international" compact />
      </section>

      <section className="wrap detail" id="quote">
        <div>
          <div className="band" style={{ border: 0 }}>
            <article>
              <span>International</span>
              <h2>Customer form</h2>
              <p>Leave names, contacts, and dates. The desk replies with two or three honest options — no live international API checkout yet.</p>
            </article>
          </div>
          <ul className="checklist" style={{ marginTop: 8 }}>
            <li>One-way, round trip, and multi-city.</li>
            <li>Kathmandu origins daily; other origins welcome.</li>
            <li>Powered by Galileo for desk quoting workflows.</li>
            <li>Nothing issued until you confirm the fare note.</li>
          </ul>
          {legsNote ? <p className="muted" style={{ marginTop: 14 }}>{legsNote}</p> : null}
          <img src="/places/kathmandu.jpg" alt="Boudhanath stupa in Kathmandu" style={{ marginTop: 22, borderRadius: 24, height: 320, width: "100%", objectFit: "cover" }} />
        </div>
        <InquiryForm
          kind="ticket"
          title="International flight request"
          intro="Tell us who is traveling and where. Two or three honest options come back by email."
          origin={from}
          destination={to}
          departDate={date}
          returnDate={returnDate}
          travelers={travelers}
          flightSnapshot={legsNote || (trip !== "oneway" ? `Trip type: ${trip}` : "")}
        />
      </section>
    </main>
  );
}
