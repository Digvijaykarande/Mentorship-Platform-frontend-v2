"use client";

import { Card } from "@/components/ui/card";
import { CountUp, Reveal } from "@/components/common/Motion";
import { GLASS_CARD } from "../PublicBits";
import { STATS } from "../publicData";

export default function HomeStats() {
  return (
    <section className="px-4 sm:px-6">
      <Reveal className="mx-auto w-full max-w-4xl">
<Card className={`${GLASS_CARD} grid grid-cols-3 divide-x divide-slate-200 dark:divide-white/10 py-6 sm:py-8`}>
        {STATS.map(({ value, suffix, label }) => (
          <div key={label} className="px-2 text-center">
            <p className="bg-gradient-to-r from-primary-600 to-cyan-500 dark:from-primary-300 dark:to-cyan-300 bg-clip-text text-3xl font-extrabold italic text-transparent sm:text-5xl">
              <CountUp value={value} suffix={suffix} />
            </p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 sm:text-xs">{label}</p>
          </div>
        ))}
      </Card>
      </Reveal>
    </section>
  );
}
