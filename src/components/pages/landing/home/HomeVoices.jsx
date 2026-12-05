"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LandingSection, SectionHeading } from "../common/LandingBits";
import { VOICES } from "../landingData";

/**
 * Carousel with the centre card enlarged and its neighbours faded, like the reference.
 * These are descriptions of each role's day on the platform, not customer reviews.
 * Swap in real testimonials in landingData.js (VOICES) once you have them.
 */
export default function HomeVoices() {
  const [active, setActive] = useState(0);
  const n = VOICES.length;
  const go = (i) => setActive((i + n) % n);
  const prev = VOICES[(active - 1 + n) % n];
  const next = VOICES[(active + 1) % n];
  const cur = VOICES[active];

  const side = (v) => (
    <Card className="hidden gap-3 rounded-2xl bg-muted/40 p-5 opacity-60 shadow-none md:flex">
      <div className="flex gap-0.5 text-secondary-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}</div>
      <p className="line-clamp-4 text-xs italic leading-5 text-muted-foreground">&ldquo;{v.quote}&rdquo;</p>
      <p className="border-t pt-3 text-xs font-semibold text-foreground">{v.role}</p>
    </Card>
  );

  return (
    <LandingSection id="voices">
      <SectionHeading
        pill="A day on the platform"
        title="Made for Everyone Who Runs and Joins a Programme"
        description="See how interns, mentors, admins and partners use the Loyanox workspace day to day."
      />

      <Reveal>
        <div className="mx-auto grid max-w-5xl items-center gap-5 md:grid-cols-[1fr_1.6fr_1fr] lg:gap-6">
          {side(prev)}
          <Card key={active} className="animate-in fade-in zoom-in-95 gap-4 rounded-3xl border-primary-300 p-5 shadow-xl duration-300 sm:p-6 dark:border-primary-400/40">
            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-0.5 text-secondary-500">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <Badge variant="outline" className="h-6 gap-1.5 px-2.5 text-[10px]">{cur.badge}</Badge>
            </div>
            <Quote className="h-6 w-6 text-primary-300 dark:text-primary-500/60" />
            <p className="-mt-2 text-base italic leading-7 text-foreground sm:text-lg">{cur.quote}</p>
            <div className="flex items-center gap-3 border-t pt-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-200">
                <cur.icon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-foreground">{cur.role}</p>
                <p className="text-xs text-muted-foreground">{cur.point}</p>
              </div>
            </div>
          </Card>
          {side(next)}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => go(active - 1)} aria-label="Previous">
            <ChevronLeft />
          </Button>
          <div className="flex items-center gap-2">
            {VOICES.map((v, i) => (
              <Button
                key={v.role}
                variant="unstyled"
                aria-label={`Show ${v.role}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={cn("h-2 rounded-full p-0 transition-all", i === active ? "w-6 bg-primary-700 dark:bg-primary-400" : "w-2 bg-primary-200 dark:bg-primary-800")}
              />
            ))}
          </div>
          <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => go(active + 1)} aria-label="Next">
            <ChevronRight />
          </Button>
        </div>
      </Reveal>
    </LandingSection>
  );
}
