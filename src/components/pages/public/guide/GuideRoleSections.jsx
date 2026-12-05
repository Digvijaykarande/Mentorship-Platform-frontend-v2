"use client";

import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { Eyebrow, FeatureCard, LinkButton, Section } from "../PublicBits";
import { ROLES } from "../publicData";

/** One banded section per role, like the numbered "SERVICE 01" blocks in the reference. */
export default function GuideRoleSections() {
  return (
    <>
      {ROLES.map((role, i) => (
        <Section key={role.id} id={role.id} tone={i % 2 ? "tint" : "base"}>
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <Eyebrow icon={role.icon}>Role {String(i + 1).padStart(2, "0")}</Eyebrow>
            <h2 className="mt-4 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-4xl">{role.label} workspace</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">{role.headline} {role.summary}</p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {role.points.map((point) => (
              <Reveal key={point}>
                <FeatureCard icon={CheckCircle2} title={point} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <Card className="gap-4 rounded-2xl p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <role.icon className="h-4 w-4 text-primary-600 dark:text-primary-300" /> Do these first
                </h3>
                <LinkButton href={role.cta.href} size="sm" className="h-9 px-4 font-semibold">{role.cta.label}</LinkButton>
              </div>
              <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {role.firstSteps.map((s, n) => (
                  <li key={s} className="flex items-start gap-2.5 rounded-lg bg-muted/60 p-3 text-xs leading-5 text-foreground">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary-600 text-[10px] font-bold text-white">{n + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
        </Section>
      ))}
    </>
  );
}
