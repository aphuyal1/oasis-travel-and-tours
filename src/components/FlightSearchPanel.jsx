import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { starterAirports } from "@/data/domestic";
import { useDomesticAirports } from "@/lib/useContent";

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

const worldCities = [
  "Kathmandu",
  "Pokhara",
  "Delhi",
  "Dubai",
  "Bangkok",
  "Kuala Lumpur",
  "Singapore",
  "Doha",
  "Tokyo",
  "London",
  "New York",
];

export default function FlightSearchPanel({ defaultMode = "international", compact = false }) {
  const navigate = useNavigate();
  const airports = useDomesticAirports();
  const airportList = airports.length ? airports : starterAirports;
  const [mode, setMode] = useState(defaultMode);
  const [trip, setTrip] = useState("oneway");
  const [from, setFrom] = useState(mode === "domestic" ? "KTM" : "Kathmandu");
  const [to, setTo] = useState(mode === "domestic" ? "PKR" : "");
  const [date, setDate] = useState(tomorrow());
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [multiLegs, setMultiLegs] = useState([
    { from: "Kathmandu", to: "", date: tomorrow() },
    { from: "", to: "", date: "" },
  ]);

  const passengerLabel = useMemo(() => {
    const count = Math.max(1, Number(passengers) || 1);
    return `${count} Adult${count === 1 ? "" : "s"}`;
  }, [passengers]);

  function switchMode(next) {
    setMode(next);
    setTrip("oneway");
    if (next === "domestic") {
      setFrom("KTM");
      setTo("PKR");
    } else {
      setFrom("Kathmandu");
      setTo("");
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    if (mode === "domestic") {
      const params = new URLSearchParams({
        origin: from,
        destination: to,
        date,
        passengers: String(Math.max(1, Number(passengers) || 1)),
        trip,
        autosearch: "1",
      });
      navigate(`/tickets/nepal?${params.toString()}`);
      return;
    }

    const params = new URLSearchParams({
      trip,
      from: trip === "multicity" ? multiLegs[0]?.from || from : from,
      to: trip === "multicity" ? multiLegs[0]?.to || to : to,
      date: trip === "multicity" ? multiLegs[0]?.date || date : date,
      return_date: trip === "roundtrip" ? returnDate : "",
      travelers: String(Math.max(1, Number(passengers) || 1)),
      legs: trip === "multicity" ? JSON.stringify(multiLegs) : "",
    });
    navigate(`/tickets?${params.toString()}#quote`);
  }

  return (
    <div className={`flight-panel ${compact ? "compact" : ""}`}>
      <div className="flight-mode-tabs" role="tablist" aria-label="Flight type">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "international"}
          className={mode === "international" ? "on" : ""}
          onClick={() => switchMode("international")}
        >
          <strong>International Flights</strong>
          <span>Powered by Galileo</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "domestic"}
          className={mode === "domestic" ? "on" : ""}
          onClick={() => switchMode("domestic")}
        >
          <strong>Domestic Flights</strong>
          <span>Across major Nepal airlines</span>
        </button>
      </div>

      <form className="flight-search-form" onSubmit={onSubmit}>
        <div className="trip-radios" role="radiogroup" aria-label="Trip type">
          {[
            ["oneway", "One Way"],
            ["roundtrip", "Round Trip"],
            ["multicity", "Multi City"],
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

        {mode === "domestic" || trip !== "multicity" ? (
          <>
            <div className="flight-fields-row">
              <label className="float-field">
                <span>From</span>
                {mode === "domestic" ? (
                  <select required value={from} onChange={(event) => setFrom(event.target.value)}>
                    {airportList.map((airport) => (
                      <option key={airport.code} value={airport.code}>
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    list="world-cities"
                    placeholder="Starting Location"
                    value={from}
                    onChange={(event) => setFrom(event.target.value)}
                  />
                )}
              </label>
              <label className="float-field">
                <span>To</span>
                {mode === "domestic" ? (
                  <select required value={to} onChange={(event) => setTo(event.target.value)}>
                    {airportList.map((airport) => (
                      <option key={airport.code} value={airport.code}>
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    list="world-cities"
                    placeholder="Where to go?"
                    value={to}
                    onChange={(event) => setTo(event.target.value)}
                  />
                )}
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
          </>
        ) : (
          <div className="multi-legs">
            {multiLegs.map((leg, index) => (
              <div className="flight-fields-row" key={`leg-${index}`}>
                <label className="float-field">
                  <span>From</span>
                  <input
                    required
                    list="world-cities"
                    placeholder="Starting Location"
                    value={leg.from}
                    onChange={(event) => {
                      const next = [...multiLegs];
                      next[index] = { ...next[index], from: event.target.value };
                      setMultiLegs(next);
                    }}
                  />
                </label>
                <label className="float-field">
                  <span>To</span>
                  <input
                    required
                    list="world-cities"
                    placeholder="Where to go?"
                    value={leg.to}
                    onChange={(event) => {
                      const next = [...multiLegs];
                      next[index] = { ...next[index], to: event.target.value };
                      setMultiLegs(next);
                    }}
                  />
                </label>
                <label className="float-field">
                  <span>Date</span>
                  <input
                    required
                    type="date"
                    value={leg.date}
                    onChange={(event) => {
                      const next = [...multiLegs];
                      next[index] = { ...next[index], date: event.target.value };
                      setMultiLegs(next);
                    }}
                  />
                </label>
              </div>
            ))}
            {multiLegs.length < 4 ? (
              <button
                type="button"
                className="linkish-add"
                onClick={() => setMultiLegs((current) => [...current, { from: "", to: "", date: "" }])}
              >
                + Add another city
              </button>
            ) : null}
          </div>
        )}

        <label className="float-field">
          <span>Passengers</span>
          <input
            required
            type="number"
            min="1"
            max="9"
            value={passengers}
            onChange={(event) => setPassengers(event.target.value)}
            aria-label={passengerLabel}
          />
        </label>

        <datalist id="world-cities">
          {worldCities.map((city) => <option key={city} value={city} />)}
        </datalist>

        <button className="btn flight-search-btn" type="submit">
          Search Flights
        </button>
      </form>
    </div>
  );
}
