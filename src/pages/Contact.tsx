import PageIntro from "../components/PageIntro";
import ContactSection from "../components/ContactSection";

export default function Contact() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <PageIntro index="05" label="CONTACT" />
      <ContactSection />
    </div>
  );
}
