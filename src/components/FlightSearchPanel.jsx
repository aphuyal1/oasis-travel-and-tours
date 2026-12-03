import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InquiryForm from "@/components/InquiryForm";
import { starterAirports } from "@/data/domestic";
import { useDomesticAirports } from "@/lib/useContent";

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

/** Landing / booking panel: International = inquiry form only; Domestic = Nepal airports search. */
export default function FlightSearchPanel({ defaultMode = "international", compact = false }) {
  const navigate = useNavigate();
  const airports = useDomesticAirports();
  const airportList = airports.length ? airports : starterAirports;
  const [mode, setMode] = useState(defaultMode);
  const [trip, setTrip] = useState("oneway");
  const [from, setFrom] = useState("KTM");
  const [to, setTo] = useState("PKR");
  const [date, setDate] = useState(tomorrow());
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  function onDomesticSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams({
      origin: from,
      destination: to,
      date,
      passengers: String(Math.max(1, Number(passengers) || 1)),
      trip,
      ...(trip === "roundtrip" && returnDate ? { return_date: returnDate } : {}),
      autosearch: "1",
    });
    navigate(`/tickets/nepal?${params.toString()}`);
  }

  return (
    <div className={`flight-panel ${compact ? "compact" : ""}`}>
      <div className="flight-mode-tabs" role="tablist" aria-label="Flight type">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "international"}
          className={mode === "international" ? "on" : ""}
          onClick={() => setMode("international")}
        >
          <strong>International Flights</strong>
          <span>Request a quote from the desk</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "domestic"}
          className={mode === "domestic" ? "on" : ""}
          onClick={() => setMode("domestic")}
        >
          <strong>Domestic Flights</strong>
          <span>Nepal cities only</span>
        </button>
      </div>

      {mode === "international" ? (
        <div className="flight-intl-form">
          <p className="flight-intl-note">
            No live international search — send your route and details. The inquiry appears in the admin portal for the Kathmandu desk.
          </p>
          <InquiryForm
            kind="ticket"
            title="International flight inquiry"
            intro="Type to search airports worldwide, then send your details. The inquiry goes to the admin portal."
            origin="Kathmandu (KTM) · Tribhuvan International Airport"
          />
        </div>
      ) : (
        <form className="flight-search-form" onSubmit={onDomesticSearch}>
          <div className="trip-radios" role="radiogroup" aria-label="Trip type">
            {[
              ["oneway", "One Way"],
              ["roundtrip", "Round Trip"],
            ].map(([value, label]) => (
              <label key={value} className={trip === value ? "on" : ""}>
                <input
                  type="radio"
                  name="trip"
                  value={value}
                  checked={trip === value}
                  onChange={() => setTrip(value)}
                />
                {label}
              </label>
            ))}
          </div>

          <div className="flight-fields-row">
            <label className="float-field">
              <span>From</span>
              <select required value={from} onChange={(event) => setFrom(event.target.value)}>
                {airportList.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code}) — Nepal
                  </option>
                ))}
              </select>
            </label>
            <label className="float-field">
              <span>To</span>
              <select required value={to} onChange={(event) => setTo(event.target.value)}>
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
              <input required type="date" value={returnDate} onChange={(event) => setReturnDate(event.target.value)} />
            </label>
          ) : null}

          <label className="float-field">
            <span>Passengers</span>
            <input
              required
              type="number"
              min="1"
              max="9"
              value={passengers}
              onChange={(event) => setPassengers(event.target.value)}
            />
          </label>

          <button className="btn flight-search-btn" type="submit">
            Search Nepal Flights
          </button>
        </form>
      )}
    </div>
  );
}
