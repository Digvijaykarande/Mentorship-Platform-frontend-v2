"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";

/** Shared building blocks for the public pages: one visual system, used everywhere. */

const MONO = "[font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace]";

/** Small uppercase tag above a heading, e.g. "ROLE 01". */
export function Eyebrow({ children, icon: Icon, className }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-6 gap-1.5 rounded-md border-primary-200 bg-primary-50 px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-700",
        "dark:border-primary-400/30 dark:bg-primary-500/10 dark:text-primary-200",
        MONO,
        className,
      )}
    >
      {Icon && <Icon />}
      {children}
    </Badge>
  );
}

export function Accent({ children, className }) {
  return <span className={cn("text-primary-600 dark:text-primary-400", className)}>{children}</span>;
}

const TONES = {
  base: "bg-background",
  muted: "border-y bg-muted/50",
  tint: "border-y border-primary-100 bg-primary-50/70 dark:border-white/5 dark:bg-primary-900/20",
  band: "bg-primary-900 text-white",
};

/** A full-width band of the page with a centred container. */
export function Section({ id, tone = "base", className, children }) {
  return (
    <section id={id} className={cn("scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20", TONES[tone], className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

/** Eyebrow + centred title + subtitle. `title` may contain an <Accent>. */
export function SectionHeader({ eyebrow, icon, title, description, onDark, className }) {
  return (
    <Reveal className={cn("mx-auto mb-10 max-w-3xl text-center sm:mb-12", className)}>
      {eyebrow && <Eyebrow icon={icon} className={onDark ? "border-white/20 bg-white/10 text-white" : undefined}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-4 text-balance text-2xl font-bold tracking-tight sm:text-4xl",
          onDark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 text-sm leading-7 sm:text-base", onDark ? "text-primary-100/80" : "text-muted-foreground")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** shadcn Button rendered as a Next link (internal) or anchor (external). */
export function LinkButton({ href, external, children, ...props }) {
  const render = external ? <a href={href} target="_blank" rel="noopener noreferrer" /> : <Link href={href} />;
  return (
    <Button render={render} {...props}>
      {children}
    </Button>
  );
}

/** White rounded card with a tinted icon square, title and text (the reference's feature card). */
export function FeatureCard({ icon: Icon, title, text, tone = "bg-primary-50 text-primary-600 dark:text-primary-300 dark:bg-primary-500/15 dark:text-primary-300", children, className }) {
  return (
    <Card className={cn("h-full gap-4 rounded-2xl p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md", className)}>
      {Icon && (
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-lg", tone)}>
          <Icon className="h-5 w-5" />
        </span>
      )}
      <div>
        <h3 className="text-base font-semibold tracking-tight text-foreground">{title}</h3>
        {text && <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>}
        {children}
      </div>
    </Card>
  );
}

/** Subtle highlighted note box, e.g. "Good to know". */
export function NoteBox({ icon: Icon, title, children, className }) {
  return (
    <div className={cn("flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100", className)}>
      {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0" />}
      <p>
        <span className="font-semibold">{title} </span>
        {children}
      </p>
    </div>
  );
}

/** Dark closing call-to-action band shown at the bottom of every page. */
export function CtaBand({
  title = "Ready to run your internship with clarity?",
  text = "Create your account in a minute and step into a workspace built for growth.",
}) {
  return (
    <section className="bg-background px-4 pb-16 pt-4 sm:px-6 sm:pb-24">
      <Reveal className="mx-auto max-w-5xl">
        <Card className="relative rounded-3xl border-0 bg-primary-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-2xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-primary-100/80 sm:text-base">{text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton href="/auth/register" size="lg" className="h-11 bg-white px-6 font-semibold text-primary-900 hover:bg-primary-50">
                Create an account <ArrowRight />
              </LinkButton>
              <LinkButton href="/how-it-works" size="lg" variant="outline" className="h-11 border-white/30 bg-transparent px-6 font-semibold text-white hover:bg-white/10 hover:text-white dark:border-white/30 dark:bg-transparent">
                See how it works
              </LinkButton>
            </div>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}
