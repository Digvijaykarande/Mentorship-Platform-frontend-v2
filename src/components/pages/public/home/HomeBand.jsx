"use client";

import { LayoutGrid } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "../PublicBits";
import { FEATURES } from "../publicData";

/** Deep-blue band with white cards, echoing the dark band under the reference hero. */
export default function HomeBand() {
  return (
    <Section tone="band" className="-mt-px">
      <SectionHeader
        onDark
        eyebrow="Everything in one workspace"
        icon={LayoutGrid}
        title="Six tools that cover the whole internship"
        description="From the first task to the final review, nothing lives in a chat thread or a spreadsheet."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <Reveal key={title}>
            <Card className="h-full flex-row items-start gap-4 rounded-xl border-0 p-5 shadow-lg">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:text-primary-300 dark:bg-primary-500/15 dark:text-primary-300">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
