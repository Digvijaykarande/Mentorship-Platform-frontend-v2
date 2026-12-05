import { Reveal } from "@/components/common/Motion";
import { cn } from "@/lib/utils";
import { GRID_GAP, IconTile, LandingSection, MonoTag, SectionHeading } from "../common/LandingBits";
import { Spotlight } from "../common/Spotlight";
import { INDUSTRIES } from "../landingData";

export default function HomeIndustries() {
  return (
    <LandingSection id="industries" tone="cream">
      <SectionHeading
        pill="Real-world expertise"
        title="Projects Across Growing Skills"
        description="Explore the digital disciplines Loyanox works in every day: web, search, design and long-term maintenance."
      />

      <div className={cn("grid md:grid-cols-2 lg:grid-cols-6", GRID_GAP)}>
        {INDUSTRIES.map(({ icon, title, text, code }, i) => {
          const featured = i === 0;
          return (
            <Reveal
              key={title}
              delay={i * 60}
              direction={featured ? "scale" : "up"}
              className={cn(
                featured && "md:col-span-2 lg:col-span-3 lg:row-span-2",
                !featured && i < 3 && "lg:col-span-3",
                !featured && i >= 3 && "lg:col-span-2",
              )}
            >
              <Spotlight
                className={cn(
                  "group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/10 dark:hover:border-primary-400/30",
                  featured ? "gap-4 p-6 sm:p-8" : "gap-3 p-5",
                )}
              >
                <div className="flex items-start justify-between">
                  <IconTile
                    icon={icon}
                    className={cn(
                      "transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3",
                      featured && "h-14 w-14",
                    )}
                  />
                  <MonoTag>{code}</MonoTag>
                </div>
                <div className={cn("mt-auto", featured && "space-y-2")}>
                  <h3
                    className={cn(
                      "font-semibold text-foreground",
                      featured ? "text-2xl" : "text-sm",
                    )}
                  >
                    {title}
                  </h3>
                  <p
                    className={cn(
                      "text-muted-foreground",
                      featured ? "text-sm leading-relaxed" : "text-xs",
                    )}
                  >
                    {text}
                  </p>
                </div>
                {featured && (
                  <div className="mt-3 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-500 dark:bg-tertiary-300" />
                    Work interns deliver end-to-end
                  </div>
                )}
              </Spotlight>
            </Reveal>
          );
        })}
      </div>
    </LandingSection>
  );
}
