"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { homeFor, useAuth } from "@/lib/auth/AuthProvider";
import { NavbarThemeToggle } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LANDING_BASE, NAV_LINKS, NAV_MENUS } from "./landingData";

export function LandingBrand({ light = false, className }) {
  return (
    <Link href={LANDING_BASE} className={cn("inline-flex items-center gap-2.5", className)} aria-label="Loyanox Mentor Platform home">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-700 text-sm font-bold text-white shadow-sm">L</span>
      <span className="leading-tight">
        <span className={cn("block text-[15px] font-bold tracking-tight", light ? "text-white" : "text-foreground")}>
          Loya<span className={light ? "text-tertiary-300" : "text-primary-600 dark:text-primary-400"}>Nox</span>
        </span>
        <span className={cn("block text-[9px] font-semibold uppercase tracking-[0.2em]", light ? "text-primary-200" : "text-muted-foreground")}>
          Mentor &amp; Grow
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
    <div className={cn("items-center gap-2", stacked ? "flex flex-col" : "hidden lg:flex")}>
      <Button render={<Link href="/auth/login" />} variant="ghost" className={cn("h-10 px-4 font-medium", stacked && "w-full")}>
        Login
      </Button>
      <Button render={<Link href="/auth/register" />} className={cn("h-10 rounded-xl px-5 font-semibold", stacked && "w-full")}>
        Create Account
      </Button>
    </div>
  );
}

const linkClass = (active) =>
  cn(
    "relative flex h-full items-center px-1 text-sm font-medium transition-colors",
    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
  );

export default function LandingNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 border-b bg-white/85 backdrop-blur-md dark:bg-background/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <LandingBrand />

        <nav className="hidden h-full items-center gap-7 lg:flex" aria-label="Landing">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                {label}
                {active && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary-600" />}
              </Link>
            );
          })}
          {NAV_MENUS.map((menu) => (
            <DropdownMenu key={menu.label}>
              <DropdownMenuTrigger
                render={
                  <Button variant="unstyled" type="button" className="inline-flex h-full items-center gap-1 px-1 text-sm font-medium text-muted-foreground hover:text-foreground data-popup-open:text-foreground" />
                }
              >
                <span className="inline-flex items-center gap-1 whitespace-nowrap">{menu.label} <ChevronDown className="h-3.5 w-3.5" /></span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8} className="w-56 rounded-xl p-1.5">
                {menu.items.map(({ label, href }) => (
                  <DropdownMenuItem key={label} onClick={() => router.push(href)} className="cursor-pointer rounded-lg px-2.5 py-2 text-sm">
                    {label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Link href={`${LANDING_BASE}/contact`} aria-current={pathname === `${LANDING_BASE}/contact` ? "page" : undefined} className={linkClass(pathname === `${LANDING_BASE}/contact`)}>
            Help &amp; Contact
            {pathname === `${LANDING_BASE}/contact` && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary-600" />}
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <NavbarThemeToggle id="landing-theme-toggle" />
          <AuthActions />
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Open menu" />}>
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-4/5 gap-0 p-5">
              <SheetHeader className="p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <LandingBrand />
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Landing mobile">
                {[
                  ...NAV_LINKS,
                  ...NAV_MENUS.flatMap((m) => m.items),
                  { href: `${LANDING_BASE}/contact`, label: "Help & Contact" },
                ].map(({ href, label }) => (
                  <SheetClose
                    key={label}
                    render={
                      <Link
                        href={href}
                        className={cn(
                          "rounded-lg px-4 py-2.5 text-sm font-medium",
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
