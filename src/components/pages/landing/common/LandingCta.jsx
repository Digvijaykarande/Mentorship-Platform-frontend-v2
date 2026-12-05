import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LinkButton, Pill, SECTION_X, SECTION_Y } from "./LandingBits";
import { LANDING_BASE } from "../landingData";

/** Closing banner shown at the bottom of every landing page. White card in light mode, dark card in dark mode. */
export default function LandingCta({
  pill = "Start free • No upfront fees",
  title = "Ready to Build Your Professional Portfolio?",
  text = "Begin with Loyanox, demonstrate your skills on real projects and grow your career with mentors beside you.",
  note = "Free registration gives you lifetime access to your role workspace.",
}) {
  return (
    <section className={cn("relative", SECTION_X, SECTION_Y)}>
      <Reveal className="mx-auto max-w-4xl">
        <Card className="rounded-3xl border-primary-100 px-6 py-10 text-center shadow-xl shadow-primary-900/5 dark:border-white/10 sm:px-14 sm:py-12">
          <Pill>{pill}</Pill>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance pb-1 text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LinkButton href="/auth/register" size="lg" className="h-12 rounded-xl px-6 font-semibold">
              Create Your Free Account <ArrowRight />
            </LinkButton>
            <LinkButton href={`${LANDING_BASE}/guide`} size="lg" variant="outline" className="h-12 rounded-xl bg-card px-6 font-semibold">
              Explore the Guide
            </LinkButton>
          </div>
          <p className="mt-5 text-[11px] text-muted-foreground">{note}</p>
        </Card>
      </Reveal>
    </section>
  );
}
