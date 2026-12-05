import { BadgeCheck, CheckCircle2, Clock3, FolderKanban, LayoutDashboard, ListChecks, MessageSquareText, UploadCloud } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import MetricBar from "@/components/common/MetricBar";

const NAV = [LayoutDashboard, FolderKanban, ListChecks, UploadCloud, MessageSquareText];
const TASKS = [
  { title: "Build responsive dashboard", status: "In review", variant: "warning" },
  { title: "Write API integration notes", status: "Done", variant: "success" },
  { title: "Reusable component pass", status: "Due Fri", variant: "secondary" },
];

/** Static, illustrative mock of the intern dashboard. Pure presentation, no real data. */
export default function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary-200/60 via-primary-100/40 to-cyan-100/50 blur-2xl dark:from-primary-600/20 dark:via-transparent dark:to-cyan-500/10" />

      <Card className="relative gap-0 overflow-hidden rounded-2xl py-0 shadow-xl">
        <div className="flex items-center gap-1.5 border-b bg-muted/50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 text-[11px] font-medium text-muted-foreground">Intern workspace</span>
        </div>

        <div className="grid grid-cols-[44px_minmax(0,1fr)] sm:grid-cols-[52px_minmax(0,1fr)]">
          <div className="flex flex-col items-center gap-3 border-r py-4">
            {NAV.map((Icon, i) => (
              <span
                key={i}
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${i === 0 ? "bg-primary-600 text-white shadow" : "text-muted-foreground"}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>

          <div className="min-w-0 space-y-4 p-3 sm:p-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-300">Overview</p>
              <p className="text-base font-bold text-foreground">Good morning, Aarav</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[["Projects", "3"], ["Open tasks", "7"], ["Reviews", "12"]].map(([label, value]) => (
                <div key={label} className="rounded-lg border bg-muted/40 p-3">
                  <p className="text-[10px] font-medium text-muted-foreground">{label}</p>
                  <p className="mt-0.5 text-xl font-extrabold text-foreground">{value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 rounded-lg border bg-muted/40 p-3.5">
              <MetricBar label="Overall progress" value={72} tone="indigo" />
              <MetricBar label="Current sprint" value={45} tone="sky" size="sm" />
            </div>

            <ul className="space-y-2">
              {TASKS.map((t) => (
                <li key={t.title} className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5">
                  <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-foreground">
                    {t.status === "Done" ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" /> : <Clock3 className="h-4 w-4 shrink-0 text-muted-foreground" />}
                    <span className="truncate">{t.title}</span>
                  </span>
                  <Badge variant={t.variant} className="shrink-0 text-[10px]">{t.status}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <Card className="absolute -bottom-10 -left-2 hidden w-64 gap-0 rounded-xl p-3.5 shadow-lg sm:block md:-left-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-[11px] font-bold text-white">MP</span>
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-xs font-semibold text-foreground">
              Mentor feedback <BadgeCheck className="h-3.5 w-3.5 fill-primary-600 text-card" />
            </p>
            <p className="text-[10px] text-muted-foreground">Just now</p>
          </div>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">&ldquo;Great progress. Next, focus on responsive behaviour.&rdquo;</p>
      </Card>
    </div>
  );
}
