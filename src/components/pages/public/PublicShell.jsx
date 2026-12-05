import PublicNavbar from "./PublicNavbar";
import PublicFooter from "./PublicFooter";

/** Frame for every public page: top bar, content, footer. Follows the app's light/dark theme. */
export default function PublicShell({ children }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground antialiased">
      <PublicNavbar />
      <main>{children}</main>
      <PublicFooter />
    </div>
  );
}
