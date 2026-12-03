import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import InquiryForm from "@/components/InquiryForm";
import { formatNpr, starterAirports } from "@/data/domestic";
import { useDomesticAirports } from "@/lib/useContent";

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export default function DomesticTickets() {
  const airports = useDomesticAirports();
  const airportList = airports.length ? airports : starterAirports;
  const [origin, setOrigin] = useState("KTM");
  const [destination, setDestination] = useState("PKR");
  const [date, setDate] = useState(tomorrow());
  const [passengers, setPassengers] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(null);
  }, [origin, destination, date]);

  async function search(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSelected(null);
    try {
      const response = await base44.functions.invoke("searchDomesticFares", {
        origin,
        destination,
        date,
        passengers: Number(passengers) || 1,
      });
      const data = response?.data || response;
      if (data?.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "Could not load Nepal domestic fares just now.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  const selectedSummary = selected
    ? `${selected.airline_name} ${selected.flight_number || ""} · ${selected.origin}→${selected.destination} · ${selected.depart_time || "time TBC"} · ${formatNpr(selected.price_npr)} · ${selected.source === "live" ? "live airline price" : "desk rate"}`
    : "";

  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Nepal domestic ticketing</p>
        <h1>Flights across Nepal, priced for the day you fly.</h1>
        <p>
          Search Kathmandu, Pokhara, Biratnagar, Bhairahawa, Lukla, and the rest of the domestic network.
          When airline API keys are connected in the admin desk, live fares appear here. Until then, published desk rates stay visible.
        </p>
        <p style={{ marginTop: 14 }}>
          <Link className="btn ghost small" to="/tickets">Worldwide tickets</Link>
        </p>
      </header>

      <section className="domestic-search panel">
        <form className="form" onSubmit={search}>
          <div className="form-row">
            <label>From
              <select required value={origin} onChange={(event) => setOrigin(event.target.value)}>
                {airportList.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </label>
            <label>To
              <select required value={destination} onChange={(event) => setDestination(event.target.value)}>
                {airportList.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="form-row">
            <label>Date<input required type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
            <label>Travelers<input required type="number" min="1" max="9" value={passengers} onChange={(event) => setPassengers(event.target.value)} /></label>
          </div>
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Checking airlines…" : "Search Nepal flights"}
          </button>
        </form>
      </section>

      {error ? <p className="muted" style={{ color: "var(--clay)" }}>{error}</p> : null}

      {result ? (
        <section className="section" style={{ paddingTop: 28 }}>
          <div className="section-head">
            <h2>{result.origin} → {result.destination}</h2>
            <p>{result.meta?.note}</p>
          </div>
          <div className="fare-list">
            {(result.fares || []).map((fare) => (
              <article key={fare.id} className={`fare-card ${selected?.id === fare.id ? "on" : ""}`}>
                <div>
                  <strong>{fare.airline_name}</strong>
                  <span className="muted">{fare.flight_number || "Flight"} · {fare.depart_time || "—"} → {fare.arrive_time || "—"}</span>
                  <span className="pill">{fare.source === "live" ? "Live airline" : "Desk rate"}</span>
                  {fare.notes ? <p className="muted" style={{ margin: "8px 0 0" }}>{fare.notes}</p> : null}
                </div>
                <div className="fare-price">
                  <strong>{formatNpr(fare.price_npr)}</strong>
                  <small>per adult · {fare.currency || "NPR"}</small>
                  <button className="btn small" type="button" onClick={() => setSelected(fare)}>
                    {selected?.id === fare.id ? "Selected" : "Select"}
                  </button>
                </div>
              </article>
            ))}
            {!result.fares?.length ? (
              <p className="muted">No fares for that sector yet. Ask the desk below, or add airline API keys / desk rates in admin.</p>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="detail" style={{ marginTop: 28 }}>
        <div>
          <h2 style={{ fontSize: 36, marginBottom: 10 }}>Why book domestic here</h2>
          <ul className="checklist">
            <li>Same Kathmandu desk that already holds your trek or international ticket.</li>
            <li>Live airline pricing when the admin connects each airline API key.</li>
            <li>Desk rates remain published for common sectors while integrations are pending.</li>
            <li>Lukla and mountain sectors include a plain note about weather and weight.</li>
          </ul>
        </div>
        <InquiryForm
          kind="domestic_ticket"
          title={selected ? "Hold this domestic flight." : "Ask for a Nepal domestic ticket."}
          intro={selected
            ? "We received your selected fare. Confirm names and contacts; the desk will recheck the live airline price before issuing."
            : "Tell us the sector and date if the search did not show a fare you need."}
          origin={origin}
          destination={destination}
          departDate={date}
          travelers={String(passengers)}
          flightSnapshot={selectedSummary}
        />
      </section>
    </main>
  );
}
