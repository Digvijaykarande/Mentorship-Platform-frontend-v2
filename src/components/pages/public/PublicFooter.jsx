import Link from "next/link";
import { ExternalLink, Heart, Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { BrandMark } from "./PublicNavbar";
import { NAV_LINKS, SITE } from "./publicData";

const link = "text-sm text-slate-400 transition-colors hover:text-white";
const heading = "text-sm font-semibold text-white";

/** Dark navy footer, same in light and dark mode (like the reference). */
export default function PublicFooter() {
  return (
    <footer className="bg-[#0b1224] px-4 pb-8 pt-14 text-slate-300 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <BrandMark light />
            <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">{SITE.tagline}</p>
          </div>

          <div>
            <h3 className={heading}>Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={link}>{label}</Link>
                </li>
              ))}
              <li><Link href="/auth/login" className={link}>Login</Link></li>
              <li><Link href="/auth/register" className={link}>Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>Support</h3>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/help#faq" className={link}>Frequently Asked Questions</Link></li>
              <li><Link href="/help#contact" className={link}>Contact Support</Link></li>
              <li><a href={`mailto:${SITE.email}`} className={link}>Email the team</a></li>
              <li>
                <a href={SITE.url} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
                  About Loyanox <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>Find Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              </li>
              {SITE.phones.map((p) => (
                <li key={p.href} className="flex gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                  <a href={p.href} className="hover:text-white">{p.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
