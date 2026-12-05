import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import FaqList from "@/components/pages/public/FaqList";
import { LandingSection, LinkButton, SectionHeading } from "../common/LandingBits";
import { HOME_FAQS, LANDING_BASE } from "../landingData";

export default function HomeFaq() {
  return (
    <LandingSection id="faq" tone="cream">
      <SectionHeading
        pill="Questions & answers"
        title="Frequently Asked Questions"
        description="Clear information about how the Loyanox platform, roles and accounts work."
      />
      <Reveal className="mx-auto max-w-3xl">
        <FaqList items={HOME_FAQS} idPrefix="landing-faq" defaultOpen={-1} />
      </Reveal>
      <Reveal className="mt-8 flex justify-center">
        <LinkButton href={`${LANDING_BASE}/contact#faq`} variant="outline" size="lg" className="h-11 rounded-xl bg-card px-6 font-semibold">
          Browse All FAQs <ArrowRight />
        </LinkButton>
      </Reveal>
    </LandingSection>
  );
}
