import { CheckCircle2, Info, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BLOCK_GAP, GRID_GAP, IconTile, LandingSection, LinkButton, MonoTag, SectionHeading } from "../common/LandingBits";
import { LANDING_BASE, ROLE_CARDS } from "../landingData";

function RoleCard({ card, index }) {
  const { eyebrow, title, text, bigLabel, bigNote, sub, points, cta, href, featured, badge, chip } = card;
  return (
    <Reveal delay={index * 80} className={cn("relative", featured && "lg:-my-4")}>
      {badge && (
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-md bg-primary-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow dark:bg-primary-500">
          {badge}
        </span>
      )}
      <Card className={cn("h-full gap-4 rounded-3xl p-5 shadow-sm sm:p-6", featured && "border-primary-700 shadow-xl ring-1 ring-primary-700/30 dark:border-primary-400")}>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <MonoTag className="bg-transparent px-0 text-muted-foreground dark:bg-transparent dark:text-muted-foreground">{eyebrow}</MonoTag>
            {chip && <MonoTag warm>{chip}</MonoTag>}
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-foreground">{title}</h3>
          <p className="text-sm leading-6 text-muted-foreground">{text}</p>
        </div>

        <div>
          <p className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-foreground">{bigLabel}</span>
            <span className="text-xs font-medium text-muted-foreground">{bigNote}</span>
          </p>
          <p className="mt-1.5 text-[11px] font-medium text-primary-700 dark:text-primary-300">{sub}</p>
        </div>

        <ul className="flex-1 space-y-3 border-t pt-5">
          {points.map(([label, strong]) => (
            <li key={label} className="flex gap-2.5 text-sm leading-5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600 dark:text-primary-300" />
              <span className={strong ? "font-semibold text-foreground" : "text-muted-foreground"}>{label}</span>
            </li>
          ))}
        </ul>

        <LinkButton
          href={href}
          size="lg"
          variant={featured ? "default" : "inverted"}
          className="h-12 w-full rounded-xl font-semibold"
        >
          {cta}
        </LinkButton>
      </Card>
    </Reveal>
  );
}

/** Three role workspaces laid out like the reference's membership tiers, plus two note cards. */
export default function HomeRoles() {
  return (
    <LandingSection id="roles">
      <SectionHeading
        pill="Workspace architecture"
        title="Simple, Role-Based Workspaces"
        description="Every Loyanox account is free to use. Pick the workspace that matches your role and start in minutes."
      />
      <div className={`grid items-stretch lg:grid-cols-3 ${GRID_GAP}`}>
        {ROLE_CARDS.map((card, i) => (
          <RoleCard key={card.key} card={card} index={i} />
        ))}
      </div>

      <div className={`mx-auto ${BLOCK_GAP} max-w-3xl space-y-4`}>
        <Reveal>
          <Card className="flex-row items-start gap-3 rounded-2xl p-4 shadow-sm">
            <IconTile icon={ShieldCheck} size="sm" />
            <div className="flex-1">
              <p className="text-sm text-foreground">
                <span className="font-semibold">Mentor approval:</span> New mentor accounts are reviewed by a programme
                admin before access is granted, so interns always learn from verified people.
              </p>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                You are notified as soon as the review is done. Interns and mentors can start using the workspace
                straight after.
              </p>
            </div>
          </Card>
        </Reveal>
        <Reveal>
          <Card className="flex-row items-start gap-3 rounded-2xl p-4 shadow-sm">
            <IconTile icon={Sparkles} />
            <div>
              <h3 className="text-base font-semibold text-foreground">Progress through demonstrated skills</h3>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground sm:text-sm">
                Loyanox looks at submitted work, quality and reliability to track how each intern grows over time.
              </p>
              <LinkButton
                href={`${LANDING_BASE}/guide`}
                variant="unstyled"
                className="mt-2 inline-flex h-auto items-center gap-1.5 p-0 text-xs font-semibold text-primary-700 hover:underline dark:text-primary-300"
              >
                <Info className="h-3.5 w-3.5" /> See the complete role comparison
              </LinkButton>
            </div>
          </Card>
        </Reveal>
      </div>
    </LandingSection>
  );
}
