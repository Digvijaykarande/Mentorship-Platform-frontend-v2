import GuideHero from "@/components/pages/landing/guide/GuideHero";
import GuideRoles from "@/components/pages/landing/guide/GuideRoles";
import GuideJourney from "@/components/pages/landing/guide/GuideJourney";
import GuideComparison from "@/components/pages/landing/guide/GuideComparison";
import GuideTips from "@/components/pages/landing/guide/GuideTips";
import LandingCta from "@/components/pages/landing/common/LandingCta";

export const metadata = {
  title: "How it works | Loyanox Mentor Platform",
  description: "A guide to the Loyanox Mentor Platform for interns, mentors and admins.",
};

export default function LandingGuidePage() {
  return (
    <>
      <GuideHero />
      <GuideRoles />
      <GuideJourney />
      <GuideComparison />
      <GuideTips />
      <LandingCta title="Ready to Get Started?" text="Create your free account in a minute and step into a workspace built for growth." />
    </>
  );
}
