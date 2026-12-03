import { Link } from "react-router-dom";
import { sajiloRental } from "@/data/payment";

export default function CarRental() {
  return (
    <main className="car-page">
      <section className="car-page-hero">
        <div className="wrap car-page-hero-inner">
          <p className="eyebrow">Official partner</p>
          <h1>{sajiloRental.partner}</h1>
          <p className="lede">{sajiloRental.tagline}</p>
          <p className="car-page-copy">{sajiloRental.blurb}</p>
          <div className="car-page-actions">
            <a className="btn car-page-cta" href={sajiloRental.url} target="_blank" rel="noreferrer">
              Visit Sajilo Rental
            </a>
            <a className="btn ghost" href={sajiloRental.url} target="_blank" rel="noreferrer">
              sajilorental.com
            </a>
          </div>
          <p className="car-page-hint">You will leave Oasis and continue on the Sajilo Rental website to choose vehicles and book.</p>
        </div>
      </section>

      <section className="wrap car-page-body">
        <div className="car-page-points">
          <article>
            <strong>With driver</strong>
            <p>Airport meets, trek drop-offs, and long hill days.</p>
          </article>
          <article>
            <strong>Self-drive</strong>
            <p>Take the keys when the trip asks for it.</p>
          </article>
          <article>
            <strong>All Nepal</strong>
            <p>{sajiloRental.coverage}</p>
          </article>
        </div>

        <div className="car-page-fleet">
          <header>
            <h2>What they offer</h2>
            <p>A short look at the fleet. Full availability and booking live on Sajilo Rental.</p>
          </header>
          <div className="car-grid large">
            {sajiloRental.vehicles.map((vehicle) => (
              <article key={vehicle.name}>
                <strong>{vehicle.name}</strong>
                <p>{vehicle.note}</p>
                <span>
                  {vehicle.with_driver ? "With driver" : ""}
                  {vehicle.with_driver && vehicle.self_drive ? " · " : ""}
                  {vehicle.self_drive ? "Self-drive" : "Driver included"}
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className="car-page-redirect">
          <div>
            <h2>Ready to book a car?</h2>
            <p>Open Sajilo Rental to see live vehicles, prices, and booking for travel across Nepal.</p>
          </div>
          <a className="btn car-page-cta" href={sajiloRental.url} target="_blank" rel="noreferrer">
            Go to sajilorental.com
          </a>
        </div>

        <p className="car-page-back">
          <Link to="/">Back to Oasis</Link>
          {" · "}
          <Link to="/tickets/nepal">Nepal flights</Link>
          {" · "}
          <Link to="/journeys">Tour packages</Link>
        </p>
      </section>
    </main>
  );
}
