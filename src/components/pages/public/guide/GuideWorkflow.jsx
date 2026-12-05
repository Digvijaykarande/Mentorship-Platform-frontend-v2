"use client";

import { Route } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "../PublicBits";
import { JOURNEY, WORKFLOW } from "../publicData";

export default function GuideWorkflow() {
  return (
    <Section tone="muted">
      <SectionHeader eyebrow="Step by step" icon={Route} title="From sign-up to standout" description="Six stages cover the whole experience, and the eight-step workflow below is what every project follows." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {JOURNEY.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title}>
            <Card className="relative h-full gap-3 overflow-hidden rounded-2xl p-6 shadow-sm">
              <span aria-hidden className="absolute right-4 top-2 text-5xl font-black text-muted-foreground/10">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:text-primary-300 dark:bg-primary-500/15 dark:text-primary-300">
                <Icon className="h-5 w-5" />
              </span>
              <div className="relative">
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <Card className="gap-4 rounded-2xl p-5 shadow-sm sm:p-6">
          <h3 className="text-sm font-semibold text-foreground">The 8-step project workflow</h3>
          <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((s, i) => (
              <li key={s} className="flex items-center gap-2.5 rounded-lg bg-muted/60 px-3 py-2.5 text-xs font-medium text-foreground">
                <span className="text-[10px] font-bold text-primary-600 dark:text-primary-300">{i + 1}.</span> {s}
              </li>
            ))}
          </ol>
        </Card>
      </Reveal>
    </Section>
  );
}
