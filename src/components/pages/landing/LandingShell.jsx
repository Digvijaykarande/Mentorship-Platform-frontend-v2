import LandingNavbar from "./LandingNavbar";
import LandingFooter from "./LandingFooter";
import BackToTop from "./common/BackToTop";
import InteractiveBackground from "./common/InteractiveBackground";
import { GridBackground } from "./common/LandingBits";

/**
 * Frame for every landing page: top bar, content, footer.
 * White in light mode, dark only in dark mode. The small-squares grid sits behind every page and reacts to the cursor.
 */
export default function LandingShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white font-sans text-foreground antialiased dark:bg-background">
      <GridBackground />
      <InteractiveBackground />
      <div className="relative">
        <LandingNavbar />
        <main>{children}</main>
        <LandingFooter />
      </div>
      <BackToTop />
    </div>
  );
}
