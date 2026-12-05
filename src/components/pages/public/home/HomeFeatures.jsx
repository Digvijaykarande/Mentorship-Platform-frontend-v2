"use client";

import { LayoutGrid } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { PublicSection, SectionHeading } from "../PublicBits";
import { FEATURES } from "../publicData";
import { cn } from "@/lib/utils";

export default function HomeFeatures() {
  return (
    <PublicSection id="features">
      <SectionHeading
        eyebrow="Everything in one place"
        icon={LayoutGrid}
        title="Our"
        accent="toolkit"
        description="Six focused tools that cover the whole internship, from the first task to the final review."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text, tone }) => (
          <Reveal key={title}>
            <Card className="group h-full gap-4 rounded-3xl border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-6 text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-none transition duration-300 hover:-translate-y-1 hover:border-primary-400/40 hover:bg-white/[0.06]">
              <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ring-white/10", tone)}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </PublicSection>
  );
}
