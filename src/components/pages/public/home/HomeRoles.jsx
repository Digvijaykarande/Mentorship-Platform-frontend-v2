"use client";

import { Check, Users } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CTA_PRIMARY, GLASS_CARD, LinkButton, PublicSection, SectionHeading } from "../PublicBits";
import { ROLES } from "../publicData";

export default function HomeRoles() {
  return (
    <PublicSection id="roles">
      <SectionHeading
        eyebrow="Who it's for"
        icon={Users}
        title="One platform,"
        accent="three workspaces"
        description="Everyone sees exactly what they need. Pick a role to see what your day looks like."
      />

      <Reveal>
        <Tabs defaultValue="intern" className="items-center gap-8">
          <TabsList className="h-auto rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-1.5">
            {ROLES.map(({ id, label, icon: Icon }) => (
              <TabsTrigger
                key={id}
                value={id}
                className="h-auto gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-500 dark:text-slate-400 data-active:border-transparent data-active:bg-primary-600 data-active:text-white dark:data-active:bg-primary-600 dark:data-active:text-white sm:px-6"
              >
                <Icon /> {label}
              </TabsTrigger>
            ))}
          </TabsList>

          {ROLES.map((role) => (
            <TabsContent key={role.id} value={role.id} className="w-full">
              <Card className={`${GLASS_CARD} grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14`}>
                <div className="flex flex-col justify-center">
                  <h3 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{role.headline}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">{role.summary}</p>
                  <LinkButton href={role.cta.href} className={`${CTA_PRIMARY} mt-7 w-fit`}>
                    {role.cta.label}
                  </LinkButton>
                </div>

                <ul className="space-y-3">
                  {role.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-4 list-none">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-primary-600 dark:text-primary-300">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-6 text-slate-700 dark:text-slate-200">{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </PublicSection>
  );
}
