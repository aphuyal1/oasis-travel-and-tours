import { useEffect, useState } from "react";
import AirportPicker from "@/components/AirportPicker";
import { submitInquiry } from "@/lib/useContent";

const empty = {
  name: "",
  email: "",
  phone: "",
  origin: "Kathmandu (KTM) · Tribhuvan International Airport",
  destination: "",
  depart_date: "",
  return_date: "",
  travelers: "2",
  cabin: "Economy",
  message: "",
};

export default function InquiryForm({
  kind = "contact",
  journeyTitle = "",
  destination = "",
  origin,
  departDate = "",
  returnDate = "",
  travelers,
  flightSnapshot = "",
  title,
  intro,
}) {
  const [form, setForm] = useState({
    ...empty,
    destination,
    origin: origin || empty.origin,
    depart_date: departDate || "",
    return_date: returnDate || "",
    travelers: travelers || empty.travelers,
    journey_title: journeyTitle,
  });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    setForm((current) => ({
      ...current,
      destination: destination || current.destination,
      origin: origin || current.origin,
      depart_date: departDate || current.depart_date,
      return_date: returnDate || current.return_date,
      travelers: travelers || current.travelers,
    }));
  }, [destination, origin, departDate, returnDate, travelers]);

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  async function onSubmit(event) {
    event.preventDefault();
    setState("saving");
    setError("");
    try {
      const result = await submitInquiry({
        kind,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        origin: form.origin.trim(),
        destination: form.destination.trim(),
        depart_date: form.depart_date || undefined,
        return_date: form.return_date || undefined,
        travelers: form.travelers,
        cabin: form.cabin,
        journey_title: journeyTitle || form.destination,
        message: form.message.trim(),
        flight_snapshot: flightSnapshot || undefined,
      });
      setState(result.stored);
      setForm({
        ...empty,
        destination,
        origin: origin || empty.origin,
        depart_date: departDate || "",
        travelers: travelers || empty.travelers,
        journey_title: journeyTitle,
      });
    } catch (err) {
      console.error(err);
      setError("The desk could not take that request just now. Please write to hello@oasistravelandtours.com.");
      setState("idle");
    }
  }

  if (state === "desk" || state === "local") {
    return (
      <div className="success">
        <strong>Received.</strong>
        <p>
          {state === "desk"
            ? "The Kathmandu desk has your note and will reply by email."
            : "Your note is saved on this browser. Once the live desk is connected, new requests go straight to the editors."}
        </p>
      </div>
    );
  }

  return (
    <form className="form panel" onSubmit={onSubmit}>
      <div>
        <h2 style={{ fontSize: 34 }}>{title}</h2>
        <p className="muted">{intro}</p>
        {flightSnapshot ? <p className="fare-selected muted">{flightSnapshot}</p> : null}
      </div>
      <div className="form-row">
        <label>Name<input required value={form.name} onChange={set("name")} autoComplete="name" /></label>
        <label>Email<input required type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label>Phone<input value={form.phone} onChange={set("phone")} autoComplete="tel" /></label>
        <label>Travelers<input value={form.travelers} onChange={set("travelers")} /></label>
      </div>
      {kind !== "contact" && (
        <>
          <div className="form-row">
            {kind === "ticket" ? (
              <>
                <AirportPicker
                  label="From"
                  required
                  value={form.origin}
                  placeholder="Type city or IATA code"
                  onChange={(next) => setForm((current) => ({ ...current, origin: next }))}
                />
                <AirportPicker
                  label="To"
                  required
                  value={form.destination}
                  placeholder="Type city or IATA code"
                  onChange={(next) => setForm((current) => ({ ...current, destination: next }))}
                />
              </>
            ) : (
              <>
                <label>{kind === "car_rental" ? "Pickup" : "From"}<input value={form.origin} onChange={set("origin")} /></label>
                <label>{kind === "car_rental" ? "Drop-off / route" : "To"}<input required={kind === "domestic_ticket" || kind === "car_rental"} value={form.destination} onChange={set("destination")} /></label>
              </>
            )}
          </div>
          <div className="form-row">
            <label>{kind === "car_rental" ? "Start date" : "Depart"}<input type="date" value={form.depart_date} onChange={set("depart_date")} /></label>
            {kind === "domestic_ticket" ? (
              <label>Cabin
                <select value={form.cabin} onChange={set("cabin")}>
                  <option>Economy</option>
                  <option>Flexible</option>
                </select>
              </label>
            ) : (
              <label>{kind === "car_rental" ? "End date" : "Return"}<input type="date" value={form.return_date} onChange={set("return_date")} /></label>
            )}
          </div>
          {kind === "ticket" && (
            <label>
              Cabin
              <select value={form.cabin} onChange={set("cabin")}>
                <option>Economy</option>
                <option>Premium economy</option>
                <option>Business</option>
                <option>First</option>
              </select>
            </label>
          )}
          {kind === "car_rental" && (
            <label>
              Driver preference
              <select value={form.cabin} onChange={set("cabin")}>
                <option>With driver</option>
                <option>Self-drive</option>
                <option>Either is fine</option>
              </select>
            </label>
          )}
        </>
      )}
      <label>
        Note
        <textarea
          value={form.message}
          onChange={set("message")}
          placeholder={
            kind === "domestic_ticket"
              ? "Payment reference or screenshot note, passport names, and anything the desk should know."
              : kind === "car_rental"
                ? "Vehicle type, luggage, trek drop-off points, or special requests for Sajilo Rental."
                : "Dates that can move, passport names, or a journey you already have in mind."
          }
        />
      </label>
      {error && <p className="muted">{error}</p>}
      <button className="btn" type="submit" disabled={state === "saving"}>
        {state === "saving" ? "Sending…" : "Send to the Kathmandu desk"}
      </button>
    </form>
  );
}
