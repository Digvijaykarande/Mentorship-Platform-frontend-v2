import Link from "next/link";
import { ExternalLink, Heart, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LandingBrand } from "./LandingNavbar";
import { LANDING_BASE, SITE } from "./landingData";

const link = "text-sm text-muted-foreground transition-colors hover:text-foreground";
const heading = "text-sm font-semibold text-foreground";

const SOCIALS = [
  { icon: FaInstagram, label: "Instagram", href: SITE.url },
  { icon: FaLinkedinIn, label: "LinkedIn", href: SITE.url },
  { icon: MessageCircle, label: "Contact", href: `${LANDING_BASE}/contact`, internal: true },
];

/** Four-column footer. Light in light mode, dark only in dark mode. */
export default function LandingFooter() {
  return (
    <footer className="relative border-t bg-muted/40 px-4 pb-6 pt-14 text-muted-foreground sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <LandingBrand />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">{SITE.tagline}</p>
            <div className="mt-4 flex gap-2">
              {SOCIALS.map(({ icon: Icon, label, href, internal }) => (
                <Button
                  key={label}
                  variant="unstyled"
                  aria-label={label}
                  render={internal ? <Link href={href} /> : <a href={href} target="_blank" rel="noopener noreferrer" />}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h3 className={heading}>Quick Links</h3>
            <ul className="mt-3 space-y-2">
              <li><Link href={LANDING_BASE} className={link}>Home</Link></li>
              <li><Link href={`${LANDING_BASE}/guide`} className={link}>How it works</Link></li>
              <li><Link href={`${LANDING_BASE}#toolkit`} className={link}>Platform toolkit</Link></li>
              <li><Link href={`${LANDING_BASE}#roles`} className={link}>Role workspaces</Link></li>
              <li><Link href="/auth/login" className={link}>Login</Link></li>
              <li><Link href="/auth/register" className={link}>Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>Support &amp; Trust</h3>
            <ul className="mt-3 space-y-2">
              <li><Link href={`${LANDING_BASE}/contact`} className={`${link} inline-flex items-center gap-1.5`}><MessageCircle className="h-3.5 w-3.5 text-primary-600 dark:text-tertiary-300" /> Contact Support</Link></li>
              <li><Link href={`${LANDING_BASE}/contact#faq`} className={link}>Frequently Asked Questions</Link></li>
              <li><Link href={`${LANDING_BASE}#why`} className={`${link} inline-flex items-center gap-1.5`}><ShieldCheck className="h-3.5 w-3.5 text-primary-600 dark:text-tertiary-300" /> Trust &amp; Safety</Link></li>
              <li><a href={`mailto:${SITE.email}`} className={link}>Email the team</a></li>
              <li>
                <a href={SITE.servicesUrl} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
                  Loyanox services <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>Corporate Identity</h3>
            <div className="mt-3 space-y-2 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Loyanox</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground/80">Registered Office</p>
              <p className="text-xs leading-5">{SITE.address}</p>
              <p className="inline-flex items-center gap-1.5 pt-1 text-xs">
                <Mail className="h-3.5 w-3.5 text-primary-600 dark:text-tertiary-300" />
                <a href={`mailto:${SITE.email}`} className="text-primary-600 dark:text-tertiary-300 hover:underline">{SITE.email}</a>
              </p>
              <ul className="space-y-1 text-xs">
                {SITE.phones.map((p) => (
                  <li key={p.href}><a href={p.href} className="hover:text-foreground">{p.label}</a></li>
                ))}
              </ul>
              <a href={SITE.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-primary-600 dark:text-tertiary-300 hover:underline">
                <ShieldCheck className="h-3.5 w-3.5" /> Visit loyanox.com
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-8" />
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} LOYANOX. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
