"use client";

import { ArrowRight, BookOpenCheck, ClipboardCheck, UserPlus } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { Eyebrow, LinkButton, Section } from "../PublicBits";

const STEPS = [
  { icon: UserPlus, tag: "STEP 01", title: "Create your account", text: "Pick Intern or Mentor, add your details and you are in. Mentors are approved by an admin first." },
  { icon: BookOpenCheck, tag: "STEP 02", title: "Join projects and tasks", text: "See what you are assigned, when it is due, and what your mentor expects." },
  { icon: ClipboardCheck, tag: "STEP 03", title: "Submit, review, improve", text: "Send work, get structured feedback and resubmit as a new version." },
];

export default function HomeSteps() {
  return (
    <Section tone="muted">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <Reveal>
          <Eyebrow>Getting started</Eyebrow>
          <h2 className="mt-4 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            Start working in 3 simple steps
          </h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            No setup, no training session. Create an account and your workspace shows what needs you.
          </p>
          <LinkButton href="/how-it-works" size="lg" className="mt-7 h-11 px-6 font-semibold">
            Read the full guide <ArrowRight />
          </LinkButton>
        </Reveal>

        <div className="space-y-3">
          {STEPS.map(({ icon: Icon, tag, title, text }) => (
            <Reveal key={tag}>
              <Card className="flex-row items-start gap-4 rounded-xl p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:text-primary-300 dark:bg-primary-500/15 dark:text-primary-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-primary-600 dark:text-primary-300 [font-family:ui-monospace,SFMono-Regular,Menlo,monospace]">{tag}</p>
                  <h3 className="mt-0.5 text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
