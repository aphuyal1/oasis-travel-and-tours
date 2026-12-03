import InquiryForm from "@/components/InquiryForm";
import { sajiloRental } from "@/data/payment";

export default function CarRental() {
  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Partner · {sajiloRental.partner}</p>
        <h1>Car rental all around Nepal.</h1>
        <p>{sajiloRental.blurb}</p>
      </header>

      <section className="car-hero-strip">
        <div>
          <strong>With driver</strong>
          <p>Airport meets, trek drop-offs, and long days on hill roads.</p>
        </div>
        <div>
          <strong>Self-drive</strong>
          <p>Sedans and SUVs when you want the keys yourself.</p>
        </div>
        <div>
          <strong>Nationwide</strong>
          <p>{sajiloRental.coverage}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="section-head">
          <h2>Vehicles from Sajilo Rental.</h2>
          <p>Tell the desk your dates, passengers, and whether you need a driver. Oasis coordinates the booking with Sajilo Rental.</p>
        </div>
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
      </section>

      <section className="detail">
        <div>
          <h2 style={{ fontSize: 36, marginBottom: 10 }}>How it works</h2>
          <ul className="checklist">
            <li>Share pickup, drop-off, dates, and passenger count.</li>
            <li>Choose with driver or self-drive when the vehicle allows.</li>
            <li>Oasis confirms availability with Sajilo Rental and sends the quote.</li>
            <li>Pairs cleanly with a domestic flight or a Nepal tour package.</li>
          </ul>
        </div>
        <InquiryForm
          kind="car_rental"
          title="Request a Sajilo Rental vehicle"
          intro="City, dates, passengers, luggage, and with/without driver. The desk replies with options from Sajilo Rental."
          origin="Kathmandu"
          destination="Nepal road itinerary"
        />
      </section>
    </main>
  );
}
