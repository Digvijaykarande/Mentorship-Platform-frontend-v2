"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Command, Sparkles } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";
import { BLOCK_GAP, GRID_GAP, LandingSection, LinkButton, SectionHeading } from "../common/LandingBits";
import { LANDING_BASE, TOOLKIT } from "../landingData";

const FEATURE_COPY = {
  "Projects & Tasks": ["See what matters next", "Briefs, owners and due dates stay connected so nobody has to hunt for context."],
  "Submit Work": ["Keep the full story", "Upload files or links, then keep every iteration together as your work improves."],
  "Mentor Feedback": ["Feedback where work lives", "Reviews and ratings arrive beside the exact submission they belong to."],
  "Progress Tracking": ["Momentum you can point to", "Watch project and overall progress turn into a record of real delivery."],
  Notifications: ["The right nudge, on time", "Stay in sync with tasks, reviews and approvals without another chat thread."],
  "Files & Storage": ["A calmer project home", "Resources, limits and shared files are easy to find and responsibly managed."],
  "Mentor Directory": ["Know who is in the room", "Make the people guiding your journey visible to the whole programme."],
  Achievements: ["Make the wins visible", "Milestones and badges give progress a shape worth celebrating."],
};

export default function HomeToolkit() {
  const [active, setActive] = useState(0);
  const current = TOOLKIT[active];
  const copy = FEATURE_COPY[current.title];

  return (
    <LandingSection id="toolkit">
      <div className="grid items-end gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading className="mx-0 mb-0 max-w-xl text-left" pill="Platform spectrum" title="Everything your progress needs. Nothing it doesn't." description="Loyanox brings the moving parts of an internship into one focused workspace, so every role can spend less time coordinating and more time moving forward." />
        <Reveal className="flex justify-start lg:justify-end"><LinkButton href={`${LANDING_BASE}/guide`} variant="outline" size="lg" className="h-12 rounded-xl px-6 font-semibold">Explore the full toolkit <ArrowUpRight /></LinkButton></Reveal>
      </div>

      <div className={`${BLOCK_GAP} grid ${GRID_GAP} lg:grid-cols-[1.08fr_0.92fr]`}>
        <Reveal className="relative overflow-hidden rounded-[2rem] border bg-card p-5 shadow-xl shadow-primary-900/5 sm:p-6">
          <div className="relative flex h-full min-h-[390px] flex-col justify-between">
            <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Command className="h-4 w-4 text-primary-600 dark:text-cyan-300" /> One connected workspace</span><span className="h-2 w-2 animate-pulse rounded-full bg-primary-500 dark:bg-cyan-300" /></div>
            <div className="py-7"><div className="mb-4 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 ring-1 ring-primary-100 dark:bg-white/10 dark:text-cyan-200 dark:ring-white/15"><current.icon className="h-5 w-5" /></div><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-700 dark:text-cyan-200">{current.meta}</p><h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{copy[0]}</h3></div></div><p className="max-w-md text-sm leading-7 text-muted-foreground">{copy[1]}</p><div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">Connected to your project</span><span className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">Visible to your role</span></div></div>
            <div className="grid grid-cols-3 gap-2 border-t pt-5 text-xs"><div><p className="text-2xl font-semibold text-foreground">08</p><p className="mt-1 text-muted-foreground">core tools</p></div><div><p className="text-2xl font-semibold text-foreground">03</p><p className="mt-1 text-muted-foreground">role views</p></div><div><p className="text-2xl font-semibold text-primary-600 dark:text-cyan-300">1</p><p className="mt-1 text-muted-foreground">shared source</p></div></div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
          {TOOLKIT.map(({ icon: Icon, title, text, meta }, i) => (
            <Reveal key={title} delay={i * 40}>
              <button type="button" onClick={() => setActive(i)} className={cn("group flex h-full min-h-[148px] w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5", active === i ? "border-primary-500 bg-primary-600 text-white shadow-xl shadow-primary-500/20" : "border-border bg-card hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg dark:hover:border-primary-400/30")}>
                <div className="flex items-start justify-between gap-3"><span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", active === i ? "bg-white/15 text-white" : "bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300")}><Icon className="h-4 w-4" /></span><ArrowUpRight className={cn("h-4 w-4 transition-transform", active === i ? "text-white" : "text-muted-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5")} /></div>
                <div><h3 className="mt-5 text-sm font-semibold">{title}</h3><p className={cn("mt-1 text-xs leading-5", active === i ? "text-primary-100" : "text-muted-foreground")}>{text}</p></div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className={`${BLOCK_GAP} flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-muted-foreground`}><Sparkles className="h-4 w-4 text-secondary-500" /> Tap any tool to preview how it fits into the bigger journey. <span className="inline-flex items-center gap-1 text-foreground"><Check className="h-3.5 w-3.5 text-tertiary-500" /> No spreadsheet maze required.</span></Reveal>
    </LandingSection>
  );
}
