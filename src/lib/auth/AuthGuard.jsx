"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { homeFor, useAuth } from "./AuthProvider";

// A saved profile is enough to draw the page while the session is confirmed in the background.
const SHOWS_PAGE = new Set(["authenticated", "restoring", "offline"]);

function Waiting() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background" role="status" aria-label="Loading">
      <Loader2 className="h-6 w-6 animate-spin text-primary-500" />
      {slow && (
        <p className="max-w-xs text-center text-xs text-slate-500 dark:text-slate-400">
          Waking up the server. This can take up to a minute after a quiet period.
        </p>
      )}
    </div>
  );
}

/**
 * Wraps a section of the app. Signed-out visitors go to the login page (and come back after
 * signing in); signed-in users whose role does not belong here go to their own home.
 */
export default function AuthGuard({ roles, children }) {
  const { user, status } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const known = SHOWS_PAGE.has(status) && user;
  const allowed = known && (!roles || roles.includes(user.role));

  useEffect(() => {
    if (status === "anonymous") router.replace(`/auth/login?next=${encodeURIComponent(pathname)}`);
    else if (known && !allowed) router.replace(homeFor(user));
  }, [status, known, allowed, user, pathname, router]);

  if (!allowed) return <Waiting />;
  return children;
}
