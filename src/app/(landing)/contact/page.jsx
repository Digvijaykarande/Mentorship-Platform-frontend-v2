import ContactHero from "@/components/pages/landing/contact/ContactHero";
import ContactBody from "@/components/pages/landing/contact/ContactBody";
import LandingCta from "@/components/pages/landing/common/LandingCta";

export const metadata = {
  title: "Help & Contact | Loyanox Mentor Platform",
  description: "Get in touch with the Loyanox team about joining, running a programme or account help.",
};

export default function LandingContactPage() {
  return (
    <>
      <ContactHero />
      <ContactBody />
      <LandingCta title="Prefer to Just Dive In?" text="Create your free account and explore the workspace at your own pace." />
    </>
  );
}
