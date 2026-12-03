import InquiryForm from "@/components/InquiryForm";
import { useSiteSettings } from "@/lib/useContent";

export default function Contact() {
  const { settings } = useSiteSettings();
  return (
    <main className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Write to {settings.city || "Kathmandu"}.</h1>
        <p>
          {settings.address}. {settings.hours}. Email {settings.email}
          {settings.phone ? ` or call ${settings.phone}` : ""} or send the note below and the desk will answer.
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
