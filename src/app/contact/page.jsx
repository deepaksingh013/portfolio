import { ContactHero, ContactSection, FAQ } from "@/components/pages/ContactSections";
import { Guarantees } from "@/components/shared";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <Guarantees />
      <FAQ />
    </>
  );
}
