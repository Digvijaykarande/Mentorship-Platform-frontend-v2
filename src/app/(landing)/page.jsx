import HomeHero from "@/components/pages/landing/home/HomeHero";
import HomeIndustries from "@/components/pages/landing/home/HomeIndustries";
import HomeAudience from "@/components/pages/landing/home/HomeAudience";
import HomeSteps from "@/components/pages/landing/home/HomeSteps";
import HomeToolkit from "@/components/pages/landing/home/HomeToolkit";
import HomeExperience from "@/components/pages/landing/home/HomeExperience";
import HomeWhy from "@/components/pages/landing/home/HomeWhy";
import HomeRoles from "@/components/pages/landing/home/HomeRoles";
import HomeVoices from "@/components/pages/landing/home/HomeVoices";
import HomeFaq from "@/components/pages/landing/home/HomeFaq";
import LandingCta from "@/components/pages/landing/common/LandingCta";

export const metadata = {
  title: "Build Your Career with Guided Projects | Loyanox Mentor Platform",
  description: "Guided, real-project internships with mentor feedback and visible progress, built by Loyanox.",
};


export default function LandingHomePage() {
  return (
    <>
      <HomeHero />
      <HomeIndustries />
      <HomeAudience />
      <HomeSteps />
      <HomeToolkit />
      <HomeExperience />
      <HomeWhy />
      <HomeRoles />
      <HomeVoices />
      <HomeFaq />
      <LandingCta />
    </>
  );
}
