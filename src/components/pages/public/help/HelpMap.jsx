import { Card } from "@/components/ui/card";
import { SITE } from "../publicData";

export default function HelpMap() {
  return (
    <Card className="rounded-2xl p-2 shadow-sm">
      <iframe
        title="Loyanox location on Google Maps"
        src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full rounded-xl border-0 sm:h-80"
        allowFullScreen
      />
    </Card>
  );
}
