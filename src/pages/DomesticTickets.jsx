import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import DomesticPayment from "@/components/DomesticPayment";
import InquiryForm from "@/components/InquiryForm";
import { formatNpr, starterAirports } from "@/data/domestic";
import { useDomesticAirports } from "@/lib/useContent";

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export default function DomesticTickets() {
  const [params] = useSearchParams();
  const airports = useDomesticAirports();
  const airportList = airports.length ? airports : starterAirports;
  const [origin, setOrigin] = useState(params.get("origin") || "KTM");
  const [destination, setDestination] = useState(params.get("destination") || "PKR");
  const [date, setDate] = useState(params.get("date") || tomorrow());
  const [passengers, setPassengers] = useState(params.get("passengers") || "1");
  const [trip, setTrip] = useState(params.get("trip") || "oneway");
  const [returnDate, setReturnDate] = useState(params.get("return_date") || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);

  async function runSearch(next = {}) {
    const payload = {
      origin: next.origin || origin,
      destination: next.destination || destination,
      date: next.date || date,
      passengers: Number(next.passengers || passengers) || 1,
    };
    setLoading(true);
    setError("");
    setSelected(null);
    setShowForm(false);
    try {
      const response = await base44.functions.invoke("searchDomesticFares", payload);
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

  useEffect(() => {
    const nextOrigin = params.get("origin");
    const nextDestination = params.get("destination");
    const nextDate = params.get("date");
    const nextPassengers = params.get("passengers");
    const nextTrip = params.get("trip");
    const nextReturn = params.get("return_date");
    if (nextOrigin) setOrigin(nextOrigin);
    if (nextDestination) setDestination(nextDestination);
    if (nextDate) setDate(nextDate);
    if (nextPassengers) setPassengers(nextPassengers);
    if (nextTrip) setTrip(nextTrip);
    if (nextReturn) setReturnDate(nextReturn);
    if (params.get("autosearch") === "1" && nextOrigin && nextDestination && nextDate) {
      runSearch({
        origin: nextOrigin,
        destination: nextDestination,
        date: nextDate,
        passengers: nextPassengers || "1",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    setSelected(null);
    setShowForm(false);
  }, [origin, destination, date]);

  function onSearch(event) {
    event.preventDefault();
    runSearch();
  }

  function selectFare(fare) {
    setSelected(fare);
    setShowForm(false);
    window.requestAnimationFrame(() => {
      document.getElementById("pay-domestic")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const selectedSummary = selected
    ? `${selected.airline_name} ${selected.flight_number || ""} · ${selected.origin}→${selected.destination} · ${selected.depart_time || "time TBC"} · ${formatNpr(selected.price_npr)} · paid via Siddhartha QR · ${selected.source === "live" ? "live airline price" : "desk rate"}`
    : "";

  return (
    <main style={{ paddingBottom: 72 }}>
      <header className="wrap page-hero">
        <p className="eyebrow">Nepal domestic flights</p>
        <h1>Search Nepal cities only, then pay by QR.</h1>
        <p>
          From and To lists are Nepal airports only (Kathmandu, Pokhara, Lukla, and the rest of the domestic network).
          Select a fare, pay via Siddhartha Bank QR, then send booking details to the desk.
        </p>
        <p style={{ marginTop: 14 }}>
          <Link className="btn ghost small" to="/tickets">International inquiry form</Link>
        </p>
      </header>

      <section className="wrap">
        <div className="flight-panel compact domestic-only-panel">
          <div className="flight-mode-tabs" aria-hidden="true">
            <div className="on" style={{ borderRadius: 999, padding: "12px 14px" }}>
              <strong>Domestic Flights</strong>
              <span style={{ display: "block", marginTop: 2, fontSize: 11, color: "rgba(255,255,255,0.82)" }}>Nepal cities only</span>
            </div>
          </div>
          <form className="flight-search-form" onSubmit={onSearch}>
            <div className="trip-radios">
              {[
                ["oneway", "One Way"],
                ["roundtrip", "Round Trip"],
              ].map(([value, label]) => (
                <label key={value} className={trip === value ? "on" : ""}>
                  <input type="radio" name="trip" value={value} checked={trip === value} onChange={() => setTrip(value)} />
                  {label}
                </label>
              ))}
            </div>
            <div className="flight-fields-row">
              <label className="float-field">
                <span>From</span>
                <select required value={origin} onChange={(event) => setOrigin(event.target.value)}>
                  {airportList.map((airport) => (
                    <option key={airport.code} value={airport.code}>
                      {airport.city} ({airport.code}) — Nepal
                    </option>
                  ))}
                </select>
              </label>
              <label className="float-field">
                <span>To</span>
                <select required value={destination} onChange={(event) => setDestination(event.target.value)}>
                  {airportList.map((airport) => (
                    <option key={airport.code} value={airport.code}>
                      {airport.city} ({airport.code}) — Nepal
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="float-field">
              <span>Departure Date</span>
              <input required type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
            {trip === "roundtrip" ? (
              <label className="float-field">
                <span>Return Date</span>
                <input type="date" value={returnDate} onChange={(event) => setReturnDate(event.target.value)} />
              </label>
            ) : null}
            <label className="float-field">
              <span>Passengers</span>
              <input required type="number" min="1" max="9" value={passengers} onChange={(event) => setPassengers(event.target.value)} />
            </label>
            <button className="btn flight-search-btn" type="submit" disabled={loading}>
              {loading ? "Checking airlines…" : "Search Nepal Flights"}
            </button>
          </form>
        </div>
      </section>

      <div className="wrap" style={{ marginTop: 16 }}>
        {error ? <p className="muted" style={{ color: "var(--clay)" }}>{error}</p> : null}
      </div>

      {result ? (
        <section className="wrap section" style={{ paddingTop: 28 }}>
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
                  <button className="btn small" type="button" onClick={() => selectFare(fare)}>
                    {selected?.id === fare.id ? "Selected" : "Select & pay"}
                  </button>
                </div>
              </article>
            ))}
            {!result.fares?.length ? (
              <p className="muted">No fares for that Nepal sector yet. Ask the desk below, or add airline API keys / desk rates in admin.</p>
            ) : null}
          </div>
        </section>
      ) : null}

      {selected ? (
        <div className="wrap">
          <DomesticPayment
            fare={selected}
            passengers={passengers}
            onPaid={() => {
              setShowForm(true);
              window.requestAnimationFrame(() => {
                document.getElementById("domestic-booking-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
              });
            }}
          />
        </div>
      ) : null}

      <section className="wrap detail" style={{ marginTop: 28 }} id="domestic-booking-form">
        <div>
          <h2 style={{ fontSize: 36, marginBottom: 10 }}>
            {selected ? (showForm ? "Confirm after payment" : "Next: pay, then confirm") : "Need help from the desk?"}
          </h2>
          <ul className="checklist">
            <li>Only Nepal domestic airports appear in From / To.</li>
            <li>Select a fare, pay via Siddhartha QR, then confirm names.</li>
            <li>Inquiries also show in Admin → Inquiries.</li>
          </ul>
        </div>
        {(showForm || !selected) ? (
          <InquiryForm
            kind="domestic_ticket"
            title={selected ? "Booking details after QR payment" : "Ask for a Nepal domestic ticket"}
            intro={selected
              ? "Tell us you paid via Siddhartha QR (and paste the reference if you have one). The desk rechecks the fare before issuing."
              : "Tell us the Nepal sector and date if the search did not show a fare you need."}
            origin={origin}
            destination={destination}
            departDate={date}
            travelers={String(passengers)}
            flightSnapshot={selectedSummary}
          />
        ) : (
          <div className="panel">
            <h3 style={{ fontSize: 28, marginBottom: 8 }}>Payment first</h3>
            <p className="muted">Scan the QR above, then tap “I have paid” to open the booking form.</p>
          </div>
        )}
      </section>
    </main>
  );
}
