"use client";

import { Route } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { PublicSection, SectionHeading } from "../PublicBits";
import { JOURNEY } from "../publicData";

export default function GuideTimeline() {
  return (
    <PublicSection id="steps">
      <SectionHeading
        eyebrow="Step by step"
        icon={Route}
        title="From sign-up to"
        accent="standout"
        description="Six steps cover the whole experience. Each one links to something you will actually see in the app."
      />

      <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {JOURNEY.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} className="list-none">
            <Card className="relative h-full gap-4 overflow-hidden rounded-3xl border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-6 text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-none transition duration-300 hover:-translate-y-1 hover:border-primary-400/40">
              <span aria-hidden className="pointer-events-none absolute right-4 top-1 text-7xl font-black italic text-slate-900/[0.05] dark:text-white/[0.06]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-500/15 text-primary-600 dark:text-primary-300 ring-1 ring-white/10">
                <Icon className="h-5 w-5" />
              </span>
              <div className="relative">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-300">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </ol>
    </PublicSection>
  );
}
