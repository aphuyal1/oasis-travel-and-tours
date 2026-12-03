import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { starterAirports } from "@/data/domestic";
import { useDomesticAirports } from "@/lib/useContent";

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

const tripTypes = [
  { id: "one_way", label: "One Way" },
  { id: "round_trip", label: "Round Trip" },
  { id: "multi_city", label: "Multi City" },
];

export default function FlightBookingWidget({
  initialMode = "international",
  compact = false,
  onInternationalSearch,
}) {
  const navigate = useNavigate();
  const airports = useDomesticAirports();
  const airportList = airports.length ? airports : starterAirports;
  const [mode, setMode] = useState(initialMode);
  const [trip, setTrip] = useState("one_way");
  const [origin, setOrigin] = useState(mode === "domestic" ? "KTM" : "Kathmandu (KTM)");
  const [destination, setDestination] = useState(mode === "domestic" ? "PKR" : "");
  const [secondDestination, setSecondDestination] = useState("");
  const [date, setDate] = useState(tomorrow());
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1 Adult");

  const domesticOptions = useMemo(
    () => airportList.map((airport) => ({
      value: airport.code,
      label: `${airport.city} (${airport.code})`,
    })),
    [airportList],
  );

  function switchMode(next) {
    setMode(next);
    if (next === "domestic") {
      setOrigin("KTM");
      setDestination("PKR");
    } else {
      setOrigin("Kathmandu (KTM)");
      setDestination("");
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams({
      from: origin,
      to: destination,
      date,
      pax: passengers,
      trip,
    });
    if (trip === "round_trip" && returnDate) params.set("return", returnDate);
    if (trip === "multi_city" && secondDestination) params.set("via", secondDestination);

    if (mode === "domestic") {
      navigate(`/tickets/nepal?${params.toString()}`);
      return;
    }

    if (onInternationalSearch) {
      onInternationalSearch({
        origin,
        destination,
        date,
        returnDate,
        passengers,
        trip,
        secondDestination,
      });
      return;
    }
    navigate(`/tickets?${params.toString()}`);
  }

  return (
    <form className={`flight-widget ${compact ? "compact" : ""}`} onSubmit={onSubmit}>
      <div className="flight-mode-toggle" role="tablist" aria-label="Flight type">
        <button
          type="button"
          role="tab"
          className={mode === "international" ? "on" : ""}
          aria-selected={mode === "international"}
          onClick={() => switchMode("international")}
        >
          <strong>International Flights</strong>
          <small>Powered by Galileo</small>
        </button>
        <button
          type="button"
          role="tab"
          className={mode === "domestic" ? "on" : ""}
          aria-selected={mode === "domestic"}
          onClick={() => switchMode("domestic")}
        >
          <strong>Domestic Flights</strong>
          <small>Across major Nepal airlines</small>
        </button>
      </div>

      <div className="flight-trip-types" role="radiogroup" aria-label="Trip type">
        {tripTypes.map((item) => (
          <label key={item.id} className={trip === item.id ? "on" : ""}>
            <input
              type="radio"
              name="trip-type"
              value={item.id}
              checked={trip === item.id}
              onChange={() => setTrip(item.id)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      <div className="flight-fields">
        <div className="flight-row">
          <label className="flight-field">
            <span>From</span>
            {mode === "domestic" ? (
              <select required value={origin} onChange={(event) => setOrigin(event.target.value)}>
                {domesticOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            ) : (
              <input
                required
                value={origin}
                onChange={(event) => setOrigin(event.target.value)}
                placeholder="Starting location"
              />
            )}
          </label>
          <label className="flight-field">
            <span>To</span>
            {mode === "domestic" ? (
              <select required value={destination} onChange={(event) => setDestination(event.target.value)}>
                {domesticOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            ) : (
              <input
                required
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                placeholder="Where to go?"
              />
            )}
          </label>
        </div>

        {trip === "multi_city" ? (
          <label className="flight-field">
            <span>Next city</span>
            <input
              value={secondDestination}
              onChange={(event) => setSecondDestination(event.target.value)}
              placeholder="Add another city"
            />
          </label>
        ) : null}

        <label className="flight-field">
          <span>Departure Date</span>
          <input required type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>

        {trip === "round_trip" ? (
          <label className="flight-field">
            <span>Return Date</span>
            <input required type="date" value={returnDate} onChange={(event) => setReturnDate(event.target.value)} />
          </label>
        ) : null}

        <label className="flight-field">
          <span>Passengers</span>
          <select value={passengers} onChange={(event) => setPassengers(event.target.value)}>
            <option>1 Adult</option>
            <option>2 Adults</option>
            <option>3 Adults</option>
            <option>4 Adults</option>
            <option>1 Adult, 1 Child</option>
            <option>2 Adults, 1 Child</option>
            <option>2 Adults, 2 Children</option>
          </select>
        </label>
      </div>

      <button className="flight-search-btn" type="submit">
        Search Flights
      </button>
    </form>
  );
}
