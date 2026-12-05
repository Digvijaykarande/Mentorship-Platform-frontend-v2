"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { homeFor, useAuth } from "@/lib/auth/AuthProvider";
import { NavbarThemeToggle } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE } from "./publicData";

export function BrandMark({ light = false, className }) {
  return (
    <Link href="/welcome" className={cn("inline-flex items-center gap-2.5", className)} aria-label="Loyanox Mentor Platform home">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-white shadow-sm">L</span>
      <span className="leading-tight">
        <span className={cn("block text-[15px] font-bold tracking-tight", light ? "text-white" : "text-foreground")}>{SITE.name}</span>
        <span className={cn("block text-[9px] font-semibold uppercase tracking-[0.18em]", light ? "text-primary-200" : "text-muted-foreground")}>
          Mentor Platform
        </span>
      </span>
    </Link>
  );
}

function AuthActions({ stacked = false }) {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <Button render={<Link href={homeFor(user)} />} className={cn("h-10 px-5 font-semibold", stacked && "w-full")}>
        <LayoutDashboard /> Open dashboard
      </Button>
    );
  }
  return (
    <div className={cn("items-center gap-2", stacked ? "flex flex-col" : "hidden md:flex")}>
      <Button render={<Link href="/auth/login" />} variant="ghost" className={cn("h-10 px-4 font-medium", stacked && "w-full")}>
        Login
      </Button>
      <Button render={<Link href="/auth/register" />} className={cn("h-10 px-5 font-semibold", stacked && "w-full")}>
        Create Account
      </Button>
    </div>
  );
}

export default function PublicNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandMark />

        <nav className="hidden h-full items-center gap-7 md:flex" aria-label="Public">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full items-center border-b-2 text-sm font-medium transition-colors",
                  active
                    ? "border-primary-600 text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <NavbarThemeToggle id="public-theme-toggle" />
          <AuthActions />
          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Open menu" />}
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-4/5 gap-0 p-5">
              <SheetHeader className="p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <BrandMark />
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Public mobile">
                {NAV_LINKS.map(({ href, label }) => (
                  <SheetClose
                    key={href}
                    render={
                      <Link
                        href={href}
                        className={cn(
                          "rounded-lg px-4 py-3 text-sm font-medium",
                          pathname === href ? "bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200" : "text-muted-foreground hover:bg-muted",
                        )}
                      />
                    }
                  >
                    {label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto">
                <AuthActions stacked />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
