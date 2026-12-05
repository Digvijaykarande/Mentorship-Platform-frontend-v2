"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Accent, Eyebrow, LinkButton } from "../PublicBits";
import DashboardPreview from "./DashboardPreview";

const CHIPS = ["For interns", "For mentors", "For admins"];

export default function HomeHero() {
  return (
    <section className="bg-gradient-to-b from-primary-50 via-primary-50/40 to-background px-4 pb-24 pt-12 dark:from-primary-900/25 dark:via-transparent sm:px-6 sm:pb-28 sm:pt-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="min-w-0 text-center lg:text-left">
          <Reveal fade>
            <Eyebrow>Internship management platform</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Run your internship programme with <Accent>clarity</Accent>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-muted-foreground lg:mx-0">
              One workspace where interns, mentors and admins manage projects, tasks, submissions and feedback, so
              everyone knows what is next and how it is going.
            </p>
          </Reveal>
          <Reveal delay={180} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <LinkButton href="/auth/register" size="lg" className="h-11 px-6 font-semibold">
              Create an account <ArrowRight />
            </LinkButton>
            <LinkButton href="/how-it-works" size="lg" variant="outline" className="h-11 bg-card px-6 font-semibold">
              See how it works
            </LinkButton>
          </Reveal>
          <Reveal delay={240} className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            {CHIPS.map((c) => (
              <span key={c} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary-600 dark:text-primary-300" /> {c}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150} className="min-w-0 pb-12 lg:pb-0">
          <DashboardPreview />
        </Reveal>
      </div>
    </section>
  );
}
