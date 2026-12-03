import { bankPayment } from "@/data/payment";
import { formatNpr } from "@/data/domestic";

export default function DomesticPayment({ fare, passengers = 1, onPaid }) {
  if (!fare) return null;
  const adults = Math.max(1, Number(passengers) || 1);
  const total = (Number(fare.price_npr) || 0) * adults;

  return (
    <section className="pay-section" id="pay-domestic">
      <div className="pay-glow" aria-hidden="true" />
      <div className="pay-card">
        <div className="pay-copy">
          <p className="pay-kicker">Step 2 · Pay for your Nepal flight</p>
          <h2>Scan, pay, then send your details.</h2>
          <p>
            Transfer the fare to Oasis via Siddhartha Bank QR. After payment, fill the booking form so the desk can match your receipt and issue the ticket.
          </p>

          <div className="pay-summary">
            <div>
              <span>Selected flight</span>
              <strong>{fare.airline_name} {fare.flight_number || ""}</strong>
              <small>{fare.origin} → {fare.destination} · {fare.depart_time || "time TBC"}</small>
            </div>
            <div className="pay-total">
              <span>{adults} adult{adults === 1 ? "" : "s"}</span>
              <strong>{formatNpr(total)}</strong>
              <small>{formatNpr(fare.price_npr)} each</small>
            </div>
          </div>

          <ul className="pay-steps">
            <li>Open your bank or wallet app and scan the QR.</li>
            <li>Pay exactly {formatNpr(total)} when you can.</li>
            <li>Keep the payment screenshot for the form below.</li>
          </ul>

          {onPaid ? (
            <button className="btn gold" type="button" onClick={onPaid}>
              I have paid — continue to booking form
            </button>
          ) : null}
        </div>

        <aside className="pay-qr-panel">
          <div className="pay-qr-frame">
            <p className="pay-brand">{bankPayment.business}</p>
            <dl className="pay-bank">
              <div><dt>Account Number</dt><dd>{bankPayment.account_number}</dd></div>
              <div><dt>Name</dt><dd>{bankPayment.account_name}</dd></div>
              <div><dt>Bank Code</dt><dd>{bankPayment.bank_code}</dd></div>
              <div><dt>Account Type</dt><dd>{bankPayment.account_type}</dd></div>
            </dl>
            <img src={bankPayment.qr_image} alt="Siddhartha Bank payment QR for Oasis Holidays Travels" />
            <p className="pay-scan">{bankPayment.instruction}</p>
            <p className="pay-bank-name">{bankPayment.bank_name}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
