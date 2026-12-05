"use client";

import { CheckCircle2, Info, ListChecks } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { FeatureCard, NoteBox, Section, SectionHeader } from "../PublicBits";
import { CHECKLIST, GOOD_TO_KNOW } from "../publicData";

export default function GuideNotes() {
  return (
    <Section tone="muted">
      <SectionHeader eyebrow="Before you begin" icon={ListChecks} title="Good to know" description="A quick checklist and the few things that surprise people most." />

      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <Card className="h-full gap-4 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-semibold text-foreground">Have these ready</h3>
            <ul className="space-y-3">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {GOOD_TO_KNOW.map(({ icon, title, text }) => (
            <Reveal key={title}><FeatureCard icon={icon} title={title} text={text} /></Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-6">
        <NoteBox icon={Info} title="Programme note:">
          Access depends on your role and, for mentors, on admin approval. Work, feedback and progress are visible only to the people involved in that project and to platform admins.
        </NoteBox>
      </Reveal>
    </Section>
  );
}
