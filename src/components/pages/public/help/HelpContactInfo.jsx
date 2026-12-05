import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SITE } from "../publicData";

const ROWS = [
  {
    icon: MapPin,
    label: "Our headquarters",
    value: SITE.address,
    link: { text: "Get directions", href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`, external: true },
  },
  { icon: Mail, label: "Email us", value: SITE.email, link: { text: "Send email", href: `mailto:${SITE.email}` } },
  { icon: Phone, label: "Call anytime", value: SITE.phones.map((p) => p.label).join("  ·  "), link: { text: "Call now", href: SITE.phones[0].href } },
];

export default function HelpContactInfo() {
  return (
    <div className="space-y-3">
      {ROWS.map(({ icon: Icon, label, value, link }) => (
        <Card key={label} className="flex-row items-start gap-4 rounded-xl p-5 shadow-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:text-primary-300 dark:bg-primary-500/15 dark:text-primary-300">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-sm font-semibold leading-6 text-foreground">{value}</p>
            <Button
              variant="link"
              size="sm"
              render={<a href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} />}
              className="mt-1 h-auto p-0 text-xs"
            >
              {link.text} <ArrowUpRight />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
