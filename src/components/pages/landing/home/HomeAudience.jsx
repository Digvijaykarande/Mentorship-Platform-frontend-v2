import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";
import { GRID_GAP, IconTile, LandingSection, MonoTag, SectionHeading } from "../common/LandingBits";
import { Spotlight } from "../common/Spotlight";
import { AUDIENCES } from "../landingData";

export default function HomeAudience() {
  return (
    <LandingSection id="audience">
      <SectionHeading
        pill="Platform application spectrum"
        title="Built for Learners and Growing Teams"
        description="Connecting interns, mentors and programme owners with structured projects, reviews and progress tracking."
      />

      <div className={cn("grid md:grid-cols-2 lg:grid-cols-6", GRID_GAP)}>
        {AUDIENCES.map(({ icon, title, text, tag, tone }, i) => {
          const warm = tone === "warm";
          const featured = i === 0;
          return (
            <Reveal
              key={title}
              delay={i * 60}
              direction={featured ? "scale" : "up"}
              className={cn(
                featured && "md:col-span-2 lg:col-span-3 lg:row-span-2",
                !featured && "lg:col-span-3",
              )}
            >
              <Spotlight
                className={cn(
                  "group h-full overflow-hidden rounded-3xl border bg-card transition-all duration-500 hover:-translate-y-1",
                  warm
                    ? "hover:border-secondary-300 hover:shadow-2xl hover:shadow-secondary-500/10"
                    : "hover:border-primary-300 hover:shadow-2xl hover:shadow-primary-500/10",
                  featured ? "p-6 sm:p-8" : "p-4 sm:p-5",
                )}
              >
                <span
                  className={cn(
                    "absolute inset-x-6 top-0 h-[2px] rounded-b-full transition-all duration-500 group-hover:inset-x-0",
                    warm ? "bg-secondary-400" : "bg-primary-500",
                  )}
                />
                <div className="relative flex h-full flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <IconTile
                      icon={icon}
                      warm={warm}
                      size={featured ? "lg" : "md"}
                      className="transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                    />
                    <MonoTag warm={warm}>{String(i + 1).padStart(2, "0")}</MonoTag>
                  </div>
                  <div className="flex-1">
                    <h3 className={cn("font-semibold leading-snug text-foreground", featured ? "text-xl sm:text-2xl" : "text-sm")}>
                      {title}
                    </h3>
                    <p className={cn("mt-1.5 text-muted-foreground", featured ? "text-sm leading-relaxed" : "text-xs leading-5")}>
                      {text}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 self-start rounded-md border px-2 py-1 text-[10px] font-medium transition-colors",
                      warm
                        ? "border-secondary-200 bg-secondary-50 text-secondary-700 group-hover:bg-secondary-100 dark:border-secondary-400/20 dark:bg-secondary-500/10 dark:text-secondary-300"
                        : "border-primary-200 bg-primary-50 text-primary-700 group-hover:bg-primary-100 dark:border-primary-400/20 dark:bg-primary-500/10 dark:text-primary-200",
                    )}
                  >
                    <CheckCircle2 className="h-3 w-3" /> {tag}
                  </span>
                </div>
              </Spotlight>
            </Reveal>
          );
        })}
      </div>
    </LandingSection>
  );
}