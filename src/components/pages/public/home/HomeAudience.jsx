"use client";

import { Users } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { FeatureCard, Section, SectionHeader } from "../PublicBits";
import { AUDIENCES } from "../publicData";

export default function HomeAudience() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Platform audience"
        icon={Users}
        title="Built for everyone in the programme"
        description="Interns, mentors and admins each get a workspace shaped around their job, on one shared platform."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {AUDIENCES.map(({ icon, title, text }, i) => (
          <Reveal key={title} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
            <FeatureCard icon={icon} title={title} text={text} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
