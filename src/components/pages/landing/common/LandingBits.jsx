import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";

const MONO = "[font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace]";
/* ---------- Pill ---------- */
export function Pill({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm",
        "border-primary-200 bg-primary-50/80 text-primary-800 shadow-sm dark:border-primary-400/30 dark:bg-primary-500/10 dark:text-primary-100",
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-tertiary-400 shadow-[0_0_8px_2px] shadow-tertiary-400/60" />
      </span>
      {children}
    </span>
  );
}

/* ---------- MonoTag (fixed: warm = secondary/orange) ---------- */
export function MonoTag({ children, warm = false, className }) {
  return (
    <span
      className={cn(
        "rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider",
        warm
          ? "bg-secondary-50 text-secondary-700 dark:bg-secondary-500/15 dark:text-secondary-200"
          : "bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200",
        MONO,
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------- IconTile ---------- */
export function IconTile({ icon: Icon, warm = false, size = "md", className }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl",
        size === "sm" && "h-9 w-9",
        size === "md" && "h-10 w-10",
        size === "lg" && "h-12 w-12",
        warm
          ? "bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200"
          : "bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300",
        className,
      )}
    >
      <Icon className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"} />
    </span>
  );
}

/* ---------- Shared spacing scale (single source of truth for the whole landing side) ---------- */
export const SECTION_X = "px-4 sm:px-6";
export const SECTION_Y = "py-16 sm:py-20";
export const HERO_Y = "pb-16 pt-12 sm:pb-20 sm:pt-16";
export const HEADING_GAP = "mb-10 sm:mb-12";
export const BLOCK_GAP = "mt-8 sm:mt-10";
export const GRID_GAP = "gap-5 lg:gap-6";

/* Every tone is transparent or translucent so the shell's square-grid background shows through. */
const TONES = {
  base: "",
  cream: "border-y bg-muted/40",
  mint: "border-y border-primary-100 bg-primary-50/50 dark:border-white/5 dark:bg-primary-500/5",
};

export function LandingSection({ id, tone = "base", className, innerClassName, children }) {
  return (
    <section id={id} className={cn("relative scroll-mt-20", SECTION_X, SECTION_Y, TONES[tone], className)}>
      <div className={cn("relative mx-auto w-full max-w-6xl", innerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeading({ pill, title, description, className }) {
  return (
    <Reveal className={cn("mx-auto max-w-3xl text-center", HEADING_GAP, className)}>
      {pill && <Pill>{pill}</Pill>}
      <h2 className="mt-4 text-balance pb-1 text-3xl font-bold tracking-tight text-foreground sm:text-[2.35rem] sm:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{description}</p>
      )}
    </Reveal>
  );
}

export function LinkButton({ href, external, children, ...props }) {
  const render = external ? <a href={href} target="_blank" rel="noopener noreferrer" /> : <Link href={href} />;
  return (
    <Button render={render} {...props}>
      {children}
    </Button>
  );
}

/* ---------- Page background: the small-squares grid, used on every landing page ---------- */
export function GridBackground({ className }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 [--grid-line:rgba(45,91,255,0.07)] dark:[--grid-line:rgba(255,255,255,0.05)]",
        "[background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:56px_56px]",
        className,
      )}
    />
  );
}

/* ---------- Gradient text (text only, never a background) ---------- */
export function GradientText({ children, className }) {
  return (
    <span
      className={cn(
        // pb + negative mb stop `bg-clip-text` from cutting off descenders (g, p, y) under a tight line-height
        "inline-block bg-gradient-to-r from-primary-600 via-primary-500 to-tertiary-500 bg-[length:200%_auto] bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent anim-gradient dark:from-primary-400 dark:via-primary-300 dark:to-tertiary-400",
        className,
      )}
    >
      {children}
    </span>
  );
}
