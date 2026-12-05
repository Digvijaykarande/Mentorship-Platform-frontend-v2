"use client";

import { ArrowRight, CircleHelp } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import FaqList from "../FaqList";
import { LinkButton, Section, SectionHeader } from "../PublicBits";
import { FAQS } from "../publicData";

export default function HomeFaq() {
  return (
    <Section>
      <SectionHeader eyebrow="Questions & answers" icon={CircleHelp} title="Frequently asked questions" description="Clear answers about accounts, approvals and how the platform works." />
      <Reveal className="mx-auto max-w-3xl">
        <FaqList items={FAQS.slice(0, 5)} defaultOpen={-1} idPrefix="home-faq" />
        <div className="mt-6 text-center">
          <LinkButton href="/help#faq" variant="link" className="font-semibold">
            Browse all FAQs <ArrowRight />
          </LinkButton>
        </div>
      </Reveal>
    </Section>
  );
}
