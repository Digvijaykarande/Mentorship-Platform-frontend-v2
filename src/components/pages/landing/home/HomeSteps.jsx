"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";
import { BLOCK_GAP, IconTile, LandingSection, LinkButton, MonoTag, SectionHeading } from "../common/LandingBits";
import { STEPS } from "../landingData";

const STEP_META = [
  { eyebrow: "01 / SET YOUR BASE", label: "A clear starting point" },
  { eyebrow: "02 / DO THE WORK", label: "Real briefs, real momentum" },
  { eyebrow: "03 / SHOW THE GROWTH", label: "Proof you can carry forward" },
];

function JourneyVisual({ active }) {
  const step = STEPS[active];
  const meta = STEP_META[active];
  return (
    <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] border bg-card p-4 shadow-xl shadow-primary-900/5 sm:p-6">
      <div className="relative flex h-full min-h-[330px] flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-cyan-200"><span className="h-2 w-2 animate-pulse rounded-full bg-primary-500 dark:bg-cyan-300" /> Live journey</span>
          <MonoTag>{String(active + 1).padStart(2, "0")} / 03</MonoTag>
        </div>

        <div className="relative mx-auto my-8 w-full max-w-sm">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-200/60 dark:border-white/10" />
          <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-200 dark:border-white/10" />
          <div className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-primary-200 bg-primary-50 transition-all duration-500 dark:border-white/15 dark:bg-white/[0.07]">
            <IconTile icon={step.icon} size="lg" className="relative h-16 w-16 rounded-2xl bg-white text-primary-600 ring-1 ring-primary-200 dark:bg-white/10 dark:text-white dark:ring-white/20" />
          </div>
          <span className="absolute left-0 top-8 h-3 w-3 rounded-full bg-secondary-400" />
          <span className="absolute bottom-3 right-3 h-2 w-2 rounded-full bg-primary-500 dark:bg-cyan-300" />
        </div>

        <div className="rounded-2xl border bg-muted/40 p-4 transition-all duration-300">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-cyan-200">{meta.eyebrow}</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{meta.label}</p>
            </div>
            <Sparkles className="mb-1 h-5 w-5 shrink-0 text-secondary-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeSteps() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % STEPS.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <LandingSection id="steps" tone="cream">
      <SectionHeading
        pill="How Loyanox works"
        title="A better internship has a visible rhythm."
        description="From your first profile to your final milestone, every step is designed to make progress obvious, actionable and worth showing off."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
        <Reveal><JourneyVisual active={active} /></Reveal>
        <div className="flex flex-col justify-center">
          <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <span>Choose a chapter</span><span>{String(active + 1).padStart(2, "0")} of 03</span>
          </div>
          <div className="space-y-3">
            {STEPS.map(({ icon, title, text }, i) => (
              <Reveal as="button" key={title} delay={i * 70} onClick={() => setActive(i)} className={cn("group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5", active === i ? "border-primary-500 bg-card shadow-xl shadow-primary-500/10" : "border-border bg-card/70 hover:border-primary-200 hover:bg-card dark:bg-white/[0.04] dark:hover:border-primary-400/30")}>
                <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors", active === i ? "bg-primary-600 text-white" : "bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200")}><span className="text-sm font-bold">0{i + 1}</span></span>
                <span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-3"><span className="text-base font-semibold text-foreground">{title}</span><ArrowRight className={cn("h-4 w-4 shrink-0 transition-all", active === i ? "translate-x-0 text-primary-600" : "-translate-x-2 text-transparent group-hover:translate-x-0 group-hover:text-primary-500")} /></span><span className="mt-1 block text-sm leading-6 text-muted-foreground">{text}</span></span>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 flex flex-wrap items-center gap-4" delay={260}>
            <LinkButton href="/auth/register" size="lg" className="h-12 rounded-xl px-6 font-semibold">Start your journey <ArrowRight /></LinkButton>
            <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-tertiary-500" /> Free to join. Built to be clear.</span>
          </Reveal>
        </div>
      </div>
      <div className={`mx-auto ${BLOCK_GAP} flex max-w-3xl items-center justify-center gap-3 rounded-2xl border border-primary-100 bg-card/80 px-5 py-3.5 text-center text-xs font-medium text-muted-foreground shadow-sm dark:border-white/10 dark:bg-white/[0.04]`}><ShieldCheck className="h-4 w-4 shrink-0 text-primary-500" /> Every milestone leaves a useful trail for interns, mentors and programme teams.</div>
    </LandingSection>
  );
}
