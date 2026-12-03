import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { money } from "@/data/library";
import { useJourneys } from "@/lib/useContent";

const filters = [
  { id: "all", label: "All" },
  { id: "nepal", label: "Nepal" },
  { id: "world", label: "Thailand, Malaysia, Singapore, Dubai" },
];

export default function Journeys() {
  const { items } = useJourneys();
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () => items.filter((item) => filter === "all" || item.region === filter),
    [items, filter]
  );

  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Journeys</p>
        <h1>Nepal, then the warm cities.</h1>
        <p>
          Every price is a land package from Kathmandu planning, shown in US dollars or Nepalese rupees (NRs). The ticketing desk quotes international flights beside the trip so the dates agree.
        </p>
      </header>
      <div className="filters">
        {filters.map((item) => (
          <button key={item.id} className={filter === item.id ? "on" : ""} type="button" onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="cards">
        {visible.map((item) => (
          <Link className="card" key={item.slug} to={`/journeys/${item.slug}`}>
            <img src={item.image_url} alt="" />
            <div className="body">
              <div className="meta"><span>{item.place}</span><span>{item.days} days</span></div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="price">{money(item.price_from, item.currency)} <small>land from · {item.currency === "NPR" ? "NRs" : "USD"} · {item.season}</small></div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
