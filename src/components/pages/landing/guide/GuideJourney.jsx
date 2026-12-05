import { Reveal } from "@/components/common/Motion";
import { WORKFLOW } from "@/components/pages/public/publicData";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LandingSection, MonoTag, SectionHeading } from "../common/LandingBits";

/** The 8-step journey from sign up to progress, as a two-column timeline. */
export default function GuideJourney() {
  return (
    <LandingSection id="journey" tone="mint">
      <SectionHeading
        pill="The journey"
        title="From Sign Up to Visible Progress"
        description="Every task on the platform follows the same simple path, so nobody has to guess what happens next."
      />
      <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {WORKFLOW.map((step, i) => (
          <Reveal as="li" key={step} delay={i * 50}>
            <Card className="flex-row items-center gap-3 rounded-2xl px-4 py-3 shadow-sm">
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                  i === WORKFLOW.length - 1
                    ? "bg-secondary-500 text-white"
                    : "bg-primary-700 text-white",
                )}
              >
                {i + 1}
              </span>
              <span className="flex-1 text-sm font-semibold text-foreground">{step}</span>
              <MonoTag warm={i === WORKFLOW.length - 1}>STEP {String(i + 1).padStart(2, "0")}</MonoTag>
            </Card>
          </Reveal>
        ))}
      </ol>
    </LandingSection>
  );
}
