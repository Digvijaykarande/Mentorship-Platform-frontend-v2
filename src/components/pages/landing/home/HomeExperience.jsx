import {
  ArrowRight,
  CheckCircle2,
  MessageSquareText,
  Star,
  Upload,
} from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
    IconTile,
  LandingSection,
  LinkButton,
  Pill,
} from "../common/LandingBits";
import { EXPERIENCE, LANDING_BASE } from "../landingData";

function ReviewVisual() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-primary-100 bg-card p-5 shadow-xl shadow-primary-900/10 dark:border-white/10 dark:shadow-primary-950/30 sm:p-6">
      <div className="relative flex min-h-[360px] flex-col gap-3">
        <Card className="group gap-2 rounded-2xl p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-100 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
                <Upload className="h-3 w-3" />
              </span>
              <p className="text-sm font-semibold text-foreground">
                Responsive navbar
              </p>
            </div>
            <Badge variant="warning">In review</Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Submitted &bull; Version 2 &bull; 3 files
          </p>
          <div className="flex gap-1 text-secondary-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={i < 4 ? "h-4 w-4 fill-current" : "h-4 w-4"}
              />
            ))}
          </div>
        </Card>

        <div className="relative mx-auto flex h-6 w-full items-center justify-center">
          <div className="absolute inset-x-12 top-1/2 h-px bg-primary-200 dark:bg-primary-500/30" />
          <ArrowRight className="relative h-3 w-3 animate-pulse text-primary-400" />
        </div>

        <Card className="group gap-2 rounded-2xl p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
          <p className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <MessageSquareText className="h-4 w-4 text-primary-500" /> Mentor
            feedback
          </p>
          <p className="text-xs leading-5 text-muted-foreground">
            Clean structure. Add keyboard focus states and tighten the spacing
            on mobile, then resubmit.
          </p>
        </Card>

        <Card className="flex-row items-center justify-between rounded-2xl px-5 py-4 shadow-sm">
          <div>
            <span className="text-xs font-medium text-muted-foreground">
              Overall progress
            </span>
            <p className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" /> On track
            </p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-primary-700 dark:text-primary-300">
              72%
            </span>
            <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-primary-100 dark:bg-primary-900/50">
              <div className="h-full w-[72%] rounded-full bg-primary-600 dark:bg-primary-400" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function HomeExperience() {
  return (
    <LandingSection id="experience" tone="mint">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <Reveal direction="left">
          <ReviewVisual />
        </Reveal>

        <div>
          <Reveal>
            <Pill>Skill progression &amp; milestone delivery</Pill>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Practical Experience Built on Real Project Demands
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Loyanox bridges the gap between learning and professional work.
              Collaborate on structured deliverables, build a verified track
              record and grow your career with mentors beside you.
            </p>
          </Reveal>

          <div className="mt-6 space-y-4">
            {EXPERIENCE.map(({ icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} direction="right">
                <Card className="group flex-row items-start gap-3 rounded-2xl px-4 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md dark:hover:border-primary-400/30">
                  <IconTile
                    icon={icon}
                    size="sm"
                    className="transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8" delay={100}>
            <LinkButton
              href={`${LANDING_BASE}/guide`}
              size="lg"
              className="group h-12 rounded-xl px-6 font-semibold"
            >
              Explore How It Works{" "}
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </Reveal>
        </div>
      </div>
    </LandingSection>
  );
}
