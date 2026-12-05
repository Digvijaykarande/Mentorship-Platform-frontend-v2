"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";
import { BLOCK_GAP, LandingSection, LinkButton, MonoTag, Pill } from "../common/LandingBits";
import { WHY } from "../landingData";

const PRINCIPLE_DETAILS = [
  { kicker: "Trust starts before the task", stat: "01", detail: "Briefs and acceptance expectations are set upfront, so good work has a fair target." },
  { kicker: "Everyone sees the same signal", stat: "02", detail: "Interns, mentors and admins get the context they need without duplicating updates across tools." },
  { kicker: "Access stays intentional", stat: "03", detail: "Role-based access, mentor approvals and managed storage keep the programme healthy." },
];

export default function HomeWhy() {
  const [active, setActive] = useState(1);

  return (
    <LandingSection id="why" tone="cream">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Reveal className="self-center">
          <Pill><ShieldCheck className="h-3.5 w-3.5" /> Platform integrity</Pill>
          <h2 className="mt-4 max-w-xl text-balance pb-1 text-3xl font-bold tracking-tight text-foreground sm:text-[2.35rem] sm:leading-[1.15]">Built to make progress trustworthy.</h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">The best progress systems do more than show a number. They preserve context, make responsibility clear and give every person a safer place to do their best work.</p>
          <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t pt-5"><div><p className="text-2xl font-semibold text-foreground">100%</p><p className="mt-1 text-xs text-muted-foreground">version history</p></div><div><p className="text-2xl font-semibold text-foreground">3</p><p className="mt-1 text-xs text-muted-foreground">role views</p></div><div><p className="text-2xl font-semibold text-primary-600 dark:text-cyan-300">1</p><p className="mt-1 text-xs text-muted-foreground">shared workspace</p></div></div>
        </Reveal>

        <div className="relative">
          <div className="mb-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground"><span>Our operating principles</span><span>0{active + 1} / 03</span></div>
          <div className="grid gap-4">
            {WHY.map(({ icon: Icon, title, text, pill, badge }, i) => (
              <Reveal key={title} delay={i * 80}>
                <button type="button" onClick={() => setActive(i)} className={cn("group w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5", active === i ? "border-primary-500 bg-card shadow-xl shadow-primary-500/10" : "border-border bg-card/70 hover:border-primary-200 hover:bg-card dark:hover:border-primary-400/30")}>
                  <div className="flex items-start gap-4"><span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors", active === i ? "bg-primary-600 text-white" : "bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-200")}><Icon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center justify-between gap-3"><span className="text-base font-semibold text-foreground">{title}</span><MonoTag>{badge}</MonoTag></span><span className="mt-2 block text-sm leading-6 text-muted-foreground">{active === i ? text : PRINCIPLE_DETAILS[i].detail}</span></span><ArrowRight className={cn("mt-1 h-4 w-4 shrink-0 transition-all", active === i ? "translate-x-0 text-primary-600" : "-translate-x-1 text-transparent group-hover:translate-x-0 group-hover:text-primary-500")} /></div>
                  <div className={cn("grid transition-all duration-300", active === i ? "mt-5 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0")}><div className="overflow-hidden"><div className="flex items-center gap-2 border-t pt-4 text-xs font-semibold text-primary-700 dark:text-cyan-200"><CheckCircle2 className="h-4 w-4" /> {pill}<span className="ml-auto text-muted-foreground">{PRINCIPLE_DETAILS[i].kicker}</span></div></div></div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal className={`${BLOCK_GAP} overflow-hidden rounded-2xl border bg-card p-5 shadow-sm sm:p-6`} delay={220}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-200"><LockKeyhole className="h-5 w-5" /></div><div><p className="text-sm font-semibold text-foreground">A platform that respects the work behind the progress.</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Managed accounts, clear roles and a record that stays useful long after the review.</p></div></div><LinkButton href="/auth/register" size="lg" className="h-11 shrink-0 rounded-xl px-5 font-semibold">Join the workspace <ArrowRight /></LinkButton></div>
      </Reveal>
    </LandingSection>
  );
}
