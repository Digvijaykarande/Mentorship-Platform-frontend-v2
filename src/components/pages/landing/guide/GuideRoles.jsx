"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { ROLES } from "@/components/pages/public/publicData";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IconTile, LandingSection, LinkButton, MonoTag, SectionHeading } from "../common/LandingBits";

/** One tab per role: what you can do and the first four things to do. */
export default function GuideRoles() {
  return (
    <LandingSection id="roles">
      <SectionHeading
        pill="Choose your role"
        title="What You Can Do on the Platform"
        description="Pick a role to see what it covers and how to get started."
      />
      <Reveal>
        <Tabs defaultValue={ROLES[0].id} className="gap-6">
          <TabsList className="mx-auto h-12 w-full max-w-md rounded-xl p-1">
            {ROLES.map(({ id, label, icon: Icon }) => (
              <TabsTrigger key={id} value={id} className="h-10 flex-1 gap-2 rounded-lg text-sm font-semibold">
                <Icon className="h-4 w-4" /> {label}
              </TabsTrigger>
            ))}
          </TabsList>

          {ROLES.map(({ id, icon, headline, summary, points, firstSteps, cta }) => (
            <TabsContent key={id} value={id}>
              <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
                <Card className="gap-4 rounded-3xl p-5 shadow-sm sm:p-6">
                  <IconTile icon={icon} size="lg" />
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">{headline}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{summary}</p>
                  </div>
                  <ul className="space-y-2.5 border-t pt-4">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600 dark:text-primary-300" /> {p}
                      </li>
                    ))}
                  </ul>
                  <LinkButton href={cta.href} size="lg" className="h-12 self-start rounded-xl px-6 font-semibold">
                    {cta.label} <ArrowRight />
                  </LinkButton>
                </Card>

                <Card className="gap-3 rounded-3xl bg-muted/40 p-5 shadow-none sm:p-6">
                  <MonoTag warm className="self-start">YOUR FIRST STEPS</MonoTag>
                  <ol className="space-y-3">
                    {firstSteps.map((s, i) => (
                      <li key={s}>
                          <Card className="flex-row items-center gap-3 rounded-xl px-4 py-3 shadow-sm">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-700 text-xs font-bold text-white">
                            {i + 1}
                          </span>
                          <span className="text-sm font-medium text-foreground">{s}</span>
                        </Card>
                      </li>
                    ))}
                  </ol>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </LandingSection>
  );
}
