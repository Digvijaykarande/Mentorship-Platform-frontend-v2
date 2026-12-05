"use client";

import { Users } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionCard from "@/components/common/SectionCard";
import { CTA_PRIMARY, LinkButton, PublicSection, SectionHeading } from "../PublicBits";
import { ROLES } from "../publicData";

export default function GuideRoles() {
  return (
    <PublicSection id="roles">
      <SectionHeading
        eyebrow="By role"
        icon={Users}
        title="Your first"
        accent="steps"
        description="Choose your role to see what you can do and what to do first."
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
              <div className="grid gap-4 lg:grid-cols-2">
                <SectionCard
                  icon={role.icon}
                  iconClassName="bg-primary-500/15 text-primary-600 dark:text-primary-300"
                  title={`What ${role.label}s can do`}
                  description={role.summary}
                  className="border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <ul className="space-y-3">
                    {role.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </SectionCard>

                <SectionCard
                  title="Do these first"
                  description="A simple order that gets you productive fast"
                  className="border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <ol className="space-y-3">
                    {role.firstSteps.map((s, i) => (
                      <li key={s} className="flex items-start gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-indigo-500 text-[11px] font-bold text-white">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ol>
                  <LinkButton href={role.cta.href} className={`${CTA_PRIMARY} mt-6`}>
                    {role.cta.label}
                  </LinkButton>
                </SectionCard>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </PublicSection>
  );
}
