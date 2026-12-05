import PageHero from "../common/PageHero";
import { GUIDE_STATS } from "../landingData";

export default function GuideHero() {
  return (
    <PageHero
      pill="Platform guide"
      title="How the Loyanox Platform"
      accent="Works"
      description="A quick tour for new visitors: who the platform is for, what each role does, and how a task travels from assignment to feedback."
    >
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {GUIDE_STATS.map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Icon className="h-4 w-4 text-primary-600 dark:text-primary-300" /> {label}
          </span>
        ))}
      </div>
    </PageHero>
  );
}
