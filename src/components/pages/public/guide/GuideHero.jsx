"use client";

import { Compass } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Accent, Eyebrow, LinkButton } from "../PublicBits";

export default function GuideHero() {
  return (
    <section className="bg-gradient-to-b from-primary-50 to-background px-4 pb-14 pt-14 text-center dark:from-primary-900/25 dark:to-transparent sm:px-6 sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        <Reveal fade><Eyebrow icon={Compass}>Platform guide</Eyebrow></Reveal>
        <Reveal delay={60}>
          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            How the platform works for <Accent>every role</Accent>
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            New here? See what interns, mentors and admins can do, the steps from sign-up to first feedback, and what to
            have ready.
          </p>
        </Reveal>
        <Reveal delay={180} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="/auth/register" size="lg" className="h-11 px-6 font-semibold">Create an account</LinkButton>
          <LinkButton href="/help" size="lg" variant="outline" className="h-11 bg-card px-6 font-semibold">Need help?</LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
