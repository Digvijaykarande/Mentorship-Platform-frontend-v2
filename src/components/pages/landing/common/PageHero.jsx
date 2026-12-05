import { Reveal } from "@/components/common/Motion";
import { HERO_Y, Pill, SECTION_X } from "./LandingBits";
import { cn } from "@/lib/utils";

/** Compact hero for inner landing pages (Guide, Contact). Flat background, the shell grid shows through. */
export default function PageHero({ pill, title, accent, description, children }) {
  return (
    <section className={cn("relative text-center", SECTION_X, HERO_Y)}>
      <div className="relative mx-auto max-w-3xl">
        <Reveal fade><Pill>{pill}</Pill></Reveal>
        <Reveal delay={60}>
          <h1 className="mt-4 text-balance pb-1 text-4xl font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
            {title} {accent && <span className="text-primary-700 dark:text-primary-400">{accent}</span>}
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">{description}</p>
        </Reveal>
        {children && <Reveal delay={180} className="mt-6">{children}</Reveal>}
      </div>
    </section>
  );
}
