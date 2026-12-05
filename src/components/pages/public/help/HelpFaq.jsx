"use client";

import { CircleHelp } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import FaqList from "../FaqList";
import { Section, SectionHeader } from "../PublicBits";
import { FAQS } from "../publicData";

export default function HelpFaq() {
  return (
    <Section id="faq" tone="muted">
      <SectionHeader eyebrow="Questions & answers" icon={CircleHelp} title="Frequently asked questions" description="Quick answers about accounts, approvals and submitting work." />
      <Reveal className="mx-auto max-w-3xl">
        <FaqList items={FAQS} defaultOpen={0} idPrefix="help-faq" />
      </Reveal>
    </Section>
  );
}
