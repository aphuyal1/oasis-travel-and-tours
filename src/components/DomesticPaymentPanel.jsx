import { useSiteSettings } from "@/lib/useContent";
import { formatNpr } from "@/data/domestic";

const defaults = {
  payment_account_name: "OASIS HOLIDAYS TRAVELS AND TOURS PRIVATE LIMITED",
  payment_account_number: "55502669307",
  payment_bank_code: "SIDDNPKA",
  payment_account_type: "CURRENT ACCOUNT",
  payment_bank_name: "Siddhartha Bank",
  payment_qr_url: "/payment-qr.png",
};

export default function DomesticPaymentPanel({ fare, passengers = 1, onPaidNote }) {
  const { settings } = useSiteSettings();
  const accountName = settings.payment_account_name || defaults.payment_account_name;
  const accountNumber = settings.payment_account_number || defaults.payment_account_number;
  const bankCode = settings.payment_bank_code || defaults.payment_bank_code;
  const accountType = settings.payment_account_type || defaults.payment_account_type;
  const bankName = settings.payment_bank_name || defaults.payment_bank_name;
  const qrUrl = settings.payment_qr_url || defaults.payment_qr_url;
  const total = Number(fare?.price_npr || 0) * Math.max(1, Number(passengers) || 1);

  return (
    <section className="payment-panel" id="domestic-payment">
      <div className="payment-panel-glow" aria-hidden="true" />
      <div className="payment-panel-inner">
        <div className="payment-copy">
          <p className="eyebrow">Domestic flight payment</p>
          <h2>Pay by QR after you select your flight</h2>
          <p>
            Scan the Siddhartha Bank QR from your mobile banking app. Use the exact amount below and send your payment screenshot to the Kathmandu desk so we can issue the ticket.
          </p>
          {fare ? (
            <div className="payment-fare-chip">
              <strong>{fare.airline_name} {fare.flight_number || ""}</strong>
              <span>{fare.origin} → {fare.destination} · {fare.depart_time || "time TBC"}</span>
              <span className="payment-total">{formatNpr(total)} <small>for {passengers} traveler{Number(passengers) === 1 ? "" : "s"}</small></span>
            </div>
          ) : null}
          <dl className="payment-details">
            <div><dt>Account number</dt><dd>{accountNumber}</dd></div>
            <div><dt>Account name</dt><dd>{accountName}</dd></div>
            <div><dt>Bank code</dt><dd>{bankCode}</dd></div>
            <div><dt>Account type</dt><dd>{accountType}</dd></div>
            <div><dt>Bank</dt><dd>{bankName}</dd></div>
          </dl>
          {onPaidNote ? (
            <button className="btn gold" type="button" onClick={onPaidNote}>
              I have paid — send details to the desk
            </button>
          ) : null}
        </div>
        <figure className="payment-qr-card">
          <img src={qrUrl} alt="Oasis Holidays Travels Siddhartha Bank payment QR code" />
          <figcaption>Scan this from your mobile application</figcaption>
        </figure>
      </div>
    </section>
  );
}
