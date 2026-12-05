"use client";

import { ArrowRight, Route } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { CTA_GHOST, LinkButton, PublicSection, SectionHeading } from "../PublicBits";
import { JOURNEY } from "../publicData";

/** First four journey steps with ghost numbers, echoing "The Journey" on loyanox.com. */
export default function HomeJourneyTeaser() {
  return (
    <PublicSection id="journey">
      <SectionHeading
        eyebrow="Getting started"
        icon={Route}
        title="The"
        accent="journey"
        description="From creating your account to your first review, here is how it goes, step by step."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {JOURNEY.slice(0, 4).map(({ title, text }, i) => (
          <Reveal key={title}>
            <Card className="relative h-full gap-3 overflow-hidden rounded-3xl border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-6 text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-none">
              <span aria-hidden className="pointer-events-none absolute right-4 top-2 text-6xl font-black italic text-slate-900/[0.05] dark:text-white/[0.06]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative mt-6 text-lg font-bold italic tracking-tight text-slate-900 dark:text-white">{title}</h3>
              <p className="relative text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <LinkButton href="/how-it-works" variant="outline" className={CTA_GHOST}>
          Read the full guide <ArrowRight />
        </LinkButton>
      </Reveal>
    </PublicSection>
  );
}
