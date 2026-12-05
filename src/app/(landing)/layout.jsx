import LandingShell from "@/components/pages/landing/LandingShell";

export const metadata = {
  title: "Loyanox Mentor Platform",
  description:
    "Guided, real-project internships with mentor feedback and visible progress. One workspace for interns, mentors and admins, built by Loyanox.",
};

export default function LandingLayout({ children }) {
  return <LandingShell>{children}</LandingShell>;
}
