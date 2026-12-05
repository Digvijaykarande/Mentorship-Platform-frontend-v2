"use client";

import { LifeBuoy } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Accent, Eyebrow } from "../PublicBits";

export default function HelpHero() {
  return (
    <section className="bg-gradient-to-b from-primary-50 to-background px-4 pb-10 pt-14 text-center dark:from-primary-900/25 dark:to-transparent sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        <Reveal fade><Eyebrow icon={LifeBuoy}>Help & contact</Eyebrow></Reveal>
        <Reveal delay={60}>
          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            We&rsquo;re here to <Accent>help</Accent>
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            Find quick answers below, or send us a message. We usually reply within 24 hours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
