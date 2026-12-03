import { company } from "@/data/library";
import InquiryForm from "@/components/InquiryForm";

export default function Contact() {
  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Write to Kathmandu.</h1>
        <p>
          {company.address}. {company.hours}. Email {company.email} or send the note below and the desk will answer.
        </p>
      </header>
      <div className="detail">
        <img src="/places/pokhara.jpg" alt="Phewa Lake in Pokhara" className="cover" />
        <InquiryForm
          kind="contact"
          title="A note for the desk"
          intro="Journeys, tickets, press, or a partnership. Say which, and leave a phone number if a call is easier."
        />
      </div>
    </main>
  );
}
