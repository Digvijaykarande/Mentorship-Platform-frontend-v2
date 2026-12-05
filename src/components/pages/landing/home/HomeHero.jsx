"use client";

import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";
import { GradientText, HERO_Y, LinkButton, Pill, SECTION_X } from "../common/LandingBits";
import { HERO_CHIPS, LANDING_BASE } from "../landingData";
import HeroVisual from "./HeroVisual";

export default function HomeHero() {
  return (
    <section className={cn("relative border-b", SECTION_X, HERO_Y)}>
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="min-w-0 text-center lg:text-left">
          <Reveal fade>
            <Pill>
              <Sparkles className="h-3 w-3" /> Internship progress, made visible
            </Pill>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-balance pb-2 text-4xl font-extrabold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.1]">
              Turn internship work into{" "}
              <GradientText>visible progress.</GradientText>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-muted-foreground lg:mx-0">
              One focused workspace for interns, mentors and programme teams to
              assign work, track momentum and build a record of real project
              experience.
            </p>
          </Reveal>
          <Reveal delay={220} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <LinkButton
              href="/auth/register"
              size="lg"
              className="group relative h-12 overflow-hidden rounded-xl px-7 font-semibold"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started for Free <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </LinkButton>
            <LinkButton
              href={`${LANDING_BASE}/guide`}
              size="lg"
              variant="outline"
              className="h-12 rounded-xl bg-card px-7 font-semibold"
            >
              See how it works
            </LinkButton>
          </Reveal>
          <Reveal delay={300} className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            {HERO_CHIPS.map((c) => (
              <span key={c} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary-600 dark:text-primary-300" /> {c}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal delay={200} direction="scale" className="min-w-0">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}