import { useEffect, useId, useMemo, useRef, useState } from "react";

let cachedAirports = null;
let loadingPromise = null;

function loadAirports() {
  if (cachedAirports) return Promise.resolve(cachedAirports);
  if (loadingPromise) return loadingPromise;
  loadingPromise = fetch("/airports.json")
    .then((response) => {
      if (!response.ok) throw new Error("Could not load airports");
      return response.json();
    })
    .then((rows) => {
      cachedAirports = Array.isArray(rows) ? rows : [];
      return cachedAirports;
    })
    .catch((error) => {
      loadingPromise = null;
      throw error;
    });
  return loadingPromise;
}

function labelFor(airport) {
  if (!airport) return "";
  return `${airport.city} (${airport.iata}) · ${airport.name}`;
}

function scoreMatch(airport, query) {
  const q = query.trim().toLowerCase();
  if (!q) return airport.iata === "KTM" ? 1000 : 1;
  const iata = airport.iata.toLowerCase();
  const city = airport.city.toLowerCase();
  const name = airport.name.toLowerCase();
  const country = String(airport.country || "").toLowerCase();
  if (iata === q) return 1000;
  if (city === q) return 900;
  if (iata.startsWith(q)) return 800;
  if (city.startsWith(q)) return 700;
  if (city.includes(q)) return 500;
  if (name.includes(q)) return 300;
  if (country.includes(q)) return 100;
  return 0;
}

export default function AirportPicker({
  label = "Airport",
  value = "",
  onChange,
  required = false,
  placeholder = "Type city or airport code",
}) {
  const listId = useId();
  const rootRef = useRef(null);
  const [airports, setAirports] = useState(cachedAirports || []);
  const [query, setQuery] = useState(value || "");
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(Boolean(cachedAirports));

  useEffect(() => {
    let live = true;
    loadAirports()
      .then((rows) => {
        if (!live) return;
        setAirports(rows);
        setReady(true);
      })
      .catch(() => {
        if (live) setReady(true);
      });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  useEffect(() => {
    function onPointer(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, []);

  const matches = useMemo(() => {
    const scored = airports
      .map((airport) => ({ airport, score: scoreMatch(airport, query) }))
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score || a.airport.city.localeCompare(b.airport.city));
    return scored.slice(0, 12).map((row) => row.airport);
  }, [airports, query]);

  function choose(airport) {
    const next = labelFor(airport);
    setQuery(next);
    onChange?.(next, airport);
    setOpen(false);
  }

  return (
    <label className="airport-picker" ref={rootRef}>
      {label}
      <input
        required={required}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        placeholder={ready ? placeholder : "Loading airports…"}
        value={query}
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          onChange?.(next, null);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        autoComplete="off"
      />
      {open && matches.length ? (
        <ul id={listId} className="airport-picker-list" role="listbox">
          {matches.map((airport) => (
            <li key={`${airport.iata}-${airport.name}`}>
              <button type="button" role="option" onClick={() => choose(airport)}>
                <strong>{airport.city}</strong>
                <span className="code">{airport.iata}</span>
                <small>{airport.name} · {airport.country}</small>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {open && ready && query.trim() && !matches.length ? (
        <div className="airport-picker-empty">No airport match. Keep typing a city or IATA code.</div>
      ) : null}
    </label>
  );
}
