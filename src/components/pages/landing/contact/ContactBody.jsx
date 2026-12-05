import { Reveal } from "@/components/common/Motion";
import FaqList from "@/components/pages/public/FaqList";
import { LandingSection, SectionHeading } from "../common/LandingBits";
import { CONTACT_FAQS } from "../landingData";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactBody() {
  return (
    <>
      <LandingSection id="contact">
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
          <Reveal><ContactForm /></Reveal>
          <Reveal delay={80}><ContactInfo /></Reveal>
        </div>
      </LandingSection>

      <LandingSection id="faq" tone="cream">
        <SectionHeading
          pill="Questions & answers"
          title="Frequently Asked Questions"
          description="Quick answers about accounts, roles and how the platform works."
        />
        <Reveal className="mx-auto max-w-3xl">
          <FaqList items={CONTACT_FAQS} idPrefix="landing-contact-faq" defaultOpen={0} />
        </Reveal>
      </LandingSection>
    </>
  );
}
