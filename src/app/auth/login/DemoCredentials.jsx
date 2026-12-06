import { useEffect, useRef, useState } from "react";
import { Check, Copy, GraduationCap, ShieldCheck, Sparkles, UserCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEMO_ACCOUNTS = [
  { key: "intern", label: "Intern", icon: GraduationCap, email: "karandedigvijay2@gmail.com", password: "8010503097" },
  { key: "mentor", label: "Mentor", icon: UserCheck, email: "mentor@loyanox.com", password: "mentorpass123" },
  { key: "admin", label: "Admin", icon: ShieldCheck, email: "loyanoxofficial@gmail.com", password: "loyanoxofficial123" },
];

const THEMES = {
  dark: {
    section: "border border-white/10 bg-white/[0.06] backdrop-blur-sm",
    title: "text-white",
    chip: "bg-primary-500/25 text-primary-100 ring-1 ring-white/10",
    fill: "text-primary-200 hover:bg-white/10 hover:text-white",
    tabs: "bg-white/5 ring-1 ring-white/10",
    tabOn: "bg-white/15 text-white shadow-sm",
    tabOff: "text-slate-400 hover:text-white",
    row: "border-white/10 bg-white/5",
    label: "text-slate-400",
    value: "text-slate-100",
    copy: "text-slate-400 hover:bg-white/10 hover:text-white",
    copied: "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/15 hover:text-emerald-300",
  },
  light: {
    section:
      "border border-dashed border-primary-200 bg-primary-50/40 dark:border-primary-500/25 dark:bg-primary-500/5",
    title: "text-slate-800 dark:text-slate-200",
    chip: "bg-primary-100 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300",
    fill: "text-primary-600 hover:bg-primary-100/60 hover:text-primary-700 dark:text-primary-400 dark:hover:bg-primary-500/10",
    tabs: "bg-slate-100/80 dark:bg-slate-800/60",
    tabOn: "bg-white text-primary-700 shadow-sm dark:bg-slate-900 dark:text-primary-300",
    tabOff: "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200",
    row: "border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900",
    label: "text-slate-400",
    value: "text-slate-800 dark:text-slate-200",
    copy: "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200",
    copied:
      "bg-emerald-50 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
};

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(el);
      return ok;
    } catch {
      return false;
    }
  }
}

function CredentialRow({ label, value, copied, onCopy, t }) {
  return (
    <div className={cn("flex items-center gap-2 rounded-xl border px-3 py-1.5", t.row)}>
      <div className="min-w-0 flex-1">
        <p className={cn("text-[9.5px] font-semibold uppercase tracking-[0.12em]", t.label)}>
          {label}
        </p>
        <p className={cn("truncate font-mono text-xs", t.value)}>{value}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onClick={onCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
        className={cn("h-7 w-7 shrink-0 rounded-lg transition", copied ? t.copied : t.copy)}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </Button>
    </div>
  );
}

export default function DemoCredentials({ onFill, variant = "light", className }) {
  const t = THEMES[variant];
  const [active, setActive] = useState("intern");
  const [copied, setCopied] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const account = DEMO_ACCOUNTS.find((a) => a.key === active);

  const handleCopy = async (field) => {
    const ok = await copyText(account[field]);
    if (!ok) return;
    setCopied(field);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  };

  return (
    <section aria-label="Demo accounts" className={cn("rounded-2xl p-3.5", t.section, className)}>
      <div className="flex items-center justify-between gap-2">
        <p className={cn("flex items-center gap-2 text-xs font-semibold", t.title)}>
          <span className={cn("flex h-6 w-6 items-center justify-center rounded-lg", t.chip)}>
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          Try the live demo
        </p>
        <Button
          type="button"
          variant="ghost"
          onClick={() => onFill(account)}
          className={cn("h-6 gap-1 rounded-lg px-2 text-[11px] font-semibold", t.fill)}
        >
          <Zap className="h-3 w-3" />
          Auto-fill
        </Button>
      </div>

      <div
        role="tablist"
        aria-label="Demo role"
        className={cn("mt-3 grid grid-cols-3 gap-1 rounded-xl p-1", t.tabs)}
      >
        {DEMO_ACCOUNTS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={key === active}
            onClick={() => {
              setActive(key);
              setCopied(null);
            }}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold transition",
              key === active ? t.tabOn : t.tabOff,
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-2.5 space-y-1.5" role="tabpanel">
        <CredentialRow label="Email" value={account.email} copied={copied === "email"} onCopy={() => handleCopy("email")} t={t} />
        <CredentialRow label="Password" value={account.password} copied={copied === "password"} onCopy={() => handleCopy("password")} t={t} />
      </div>
    </section>
  );
}