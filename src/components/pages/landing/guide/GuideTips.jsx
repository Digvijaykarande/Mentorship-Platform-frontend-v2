import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { IconTile, LandingSection, SectionHeading } from "../common/LandingBits";
import { GUIDE_TIPS } from "../landingData";

export default function GuideTips() {
  return (
    <LandingSection id="tips" tone="cream">
      <SectionHeading pill="Good to know" title="Tips for a Smooth Start" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {GUIDE_TIPS.map(({ icon, title, text }, i) => (
          <Reveal key={title} delay={i * 60}>
            <Card className="h-full gap-2.5 rounded-2xl p-4 shadow-sm">
              <IconTile icon={icon} />
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <p className="text-xs leading-5 text-muted-foreground">{text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  );
}
