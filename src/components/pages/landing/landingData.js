import {
  Award,
  BarChart3,
  Bell,
  BookOpenCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FolderKanban,
  GraduationCap,
  HardDrive,
  Layers,
  LayoutDashboard,
  LineChart,
  Lock,
  MessageSquareText,
  Palette,
  Rocket,
  School,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trophy,
  UploadCloud,
  UserCheck,
  UserPlus,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

/**
 * All copy for the landing (public) side lives here, so wording can change without
 * touching layout code. Company details are re-used from the existing public data.
 */

export { SITE } from "@/components/pages/public/publicData";

export const LANDING_BASE = "/landing";

export const NAV_LINKS = [
  { href: LANDING_BASE, label: "Home" },
  { href: `${LANDING_BASE}/guide`, label: "How it works" },
];

export const NAV_MENUS = [
  {
    label: "Platform",
    items: [
      { label: "Toolkit", href: `${LANDING_BASE}#toolkit` },
      { label: "Who it is for", href: `${LANDING_BASE}#audience` },
      { label: "Three simple steps", href: `${LANDING_BASE}#steps` },
    ],
  },
  {
    label: "Why Loyanox",
    items: [
      { label: "Real project experience", href: `${LANDING_BASE}#experience` },
      { label: "Platform integrity", href: `${LANDING_BASE}#why` },
      { label: "Role workspaces", href: `${LANDING_BASE}#roles` },
    ],
  },
];

export const HERO_CHIPS = ["Reviewed task briefs", "Progress visibility", "Free to join"];

/* ---------- Dark band: what Loyanox builds (the real work interns learn on) ---------- */
export const INDUSTRIES = [
  { icon: Layers, title: "Web Development", text: "Frontend & backend delivery", code: "WD" },
  { icon: Search, title: "SEO Optimization", text: "Search visibility & audits", code: "SO" },
  { icon: Sparkles, title: "Web Re-designing", text: "Modern refreshes of live sites", code: "WR" },
  { icon: Wrench, title: "Web Maintenance", text: "Updates, fixes & monitoring", code: "WM" },
  { icon: Palette, title: "UI/UX Design", text: "Interfaces, flows & prototypes", code: "UX" },
  { icon: GraduationCap, title: "Mentored Internships", text: "Guided, reviewed learning", code: "MI" },
];

/* ---------- Audience spectrum ---------- */
export const AUDIENCES = [
  {
    icon: GraduationCap,
    title: "Students & Freshers",
    text: "Starter projects, reviewed submissions and a clear record of real work for early careers.",
    tag: "Reviewed Work Record",
    tone: "primary",
  },
  {
    icon: UserCheck,
    title: "Mentors & Team Leads",
    text: "Assign tasks, review submissions and guide interns from one organised console.",
    tag: "Structured Reviews",
    tone: "primary",
  },
  {
    icon: ShieldCheck,
    title: "Programme Admins",
    text: "Approve mentors, manage accounts and keep storage and activity in order.",
    tag: "Accounts & Approvals",
    tone: "warm",
  },
  {
    icon: School,
    title: "Colleges & Training Partners",
    text: "Follow every learner's progress without chasing spreadsheets or status calls.",
    tag: "Progress Visibility",
    tone: "primary",
  },
  {
    icon: Rocket,
    title: "Startups & Agencies",
    text: "Run a structured internship with the people and process you already have.",
    tag: "Ready-made Process",
    tone: "warm",
  },
];

/* ---------- 3 steps ---------- */
export const STEPS = [
  {
    icon: UserPlus,
    title: "Begin with Loyanox Free",
    text: "Create your account as an Intern or Mentor, complete your profile and get verified.",
  },
  {
    icon: Briefcase,
    title: "Work on Assigned Projects",
    text: "Open your projects, pick up tasks with clear briefs and submit work as files or links.",
  },
  {
    icon: Award,
    title: "Demonstrate Skills & Progress",
    text: "Receive mentor feedback, deliver within timelines and watch your progress and achievements grow.",
  },
];

/* ---------- Toolkit (the "work categories" grid) ---------- */
export const TOOLKIT = [
  { icon: FolderKanban, title: "Projects & Tasks", text: "Clear tasks with owners and due dates", meta: "Always organised" },
  { icon: UploadCloud, title: "Submit Work", text: "Files or links, every version kept", meta: "Versioned history" },
  { icon: MessageSquareText, title: "Mentor Feedback", text: "Reviews and ratings in one place", meta: "Tied to your work" },
  { icon: LineChart, title: "Progress Tracking", text: "Overall and per-project progress charts", meta: "Visual insights" },
  { icon: Bell, title: "Notifications", text: "New tasks, reviews and approvals", meta: "Stay in sync" },
  { icon: HardDrive, title: "Files & Storage", text: "Project resources with clear limits", meta: "Admin managed" },
  { icon: Users, title: "Mentor Directory", text: "Find and learn from your mentors", meta: "Know your team" },
  { icon: Trophy, title: "Achievements", text: "Milestones and badges as you grow", meta: "Celebrate wins" },
];

/* ---------- Practical experience ---------- */
export const EXPERIENCE = [
  {
    icon: CheckCircle2,
    title: "Structured Task Briefs",
    text: "Clear specifications and due dates remove ambiguity and protect everyone's effort.",
  },
  {
    icon: Clock,
    title: "Direct Mentor Feedback",
    text: "Mentors review submitted work and leave structured feedback, right where the work lives.",
  },
  {
    icon: Award,
    title: "Progress-Based Recognition",
    text: "Approved work, milestones and achievements build a verified record you can show.",
  },
];

/* ---------- Why choose ---------- */
export const WHY = [
  {
    icon: ShieldCheck,
    title: "Structured Review Workflow",
    text: "Task briefs and acceptance expectations are set upfront. Mentors review each submission and every resubmission is kept as a new version, so your history is never lost.",
    pill: "Clear Task Definitions",
    badge: "VERSIONED",
    tone: "primary",
  },
  {
    icon: LayoutDashboard,
    title: "One Workspace for Every Role",
    text: "Interns, mentors and admins each get a console built for their job, with progress, notifications and files in the same place instead of scattered across chats and sheets.",
    pill: "Role-based Dashboards",
    badge: "3 ROLES",
    tone: "highlight",
  },
  {
    icon: Lock,
    title: "Safe, Managed Accounts",
    text: "Mentor accounts are approved by an admin, access follows your role, and storage is managed with clear limits so the whole programme stays healthy and private.",
    pill: "Admin Approved Access",
    badge: "SECURE",
    tone: "warm",
  },
];

/* ---------- Role workspaces (the "tiers" block) ---------- */
export const ROLE_CARDS = [
  {
    key: "intern",
    eyebrow: "LEARNING PATHWAY",
    title: "Intern",
    text: "Your workspace for everything in your internship: what to build, when it is due, and how you are doing.",
    bigLabel: "Free",
    bigNote: "to join, with your own account",
    sub: "Instant sign up • No setup needed",
    points: [
      ["See your projects, tasks and deadlines", true],
      ["Submit files or links, every version kept", true],
      ["Read mentor feedback and request reviews", false],
      ["Track progress, milestones and achievements", false],
      ["Request more storage when you need it", false],
    ],
    cta: "Join as an Intern",
    href: "/auth/register",
  },
  {
    key: "mentor",
    eyebrow: "GUIDANCE TIER",
    title: "Mentor",
    badge: "MOST USED",
    text: "Plan projects, assign tasks and review submissions from one console built around real mentoring.",
    bigLabel: "Free",
    bigNote: "after admin approval",
    sub: "Approved by the programme admin",
    points: [
      ["Create projects and add your interns", true],
      ["Assign tasks with briefs and due dates", true],
      ["Review submissions with structured feedback", true],
      ["Spot interns who need attention at a glance", false],
      ["Browse the mentor directory", false],
    ],
    cta: "Join as a Mentor",
    href: "/auth/register",
    featured: true,
  },
  {
    key: "admin",
    eyebrow: "PROGRAMME CONTROL",
    title: "Admin",
    chip: "SET UP BY LOYANOX",
    text: "Keep the platform healthy: approving mentors, managing accounts and keeping storage in order.",
    bigLabel: "Invite",
    bigNote: "only, given by Loyanox",
    sub: "Full programme overview",
    points: [
      ["Approve or decline mentor accounts", true],
      ["Manage every account across the platform", true],
      ["Control storage providers and quotas", false],
      ["Keep an overview of payments and activity", false],
    ],
    cta: "Admin sign in",
    href: "/auth/login",
  },
];

/* ---------- Carousel: honest "what it looks like" scenarios (no invented testimonials) ---------- */
export const VOICES = [
  {
    role: "Intern",
    icon: GraduationCap,
    badge: "Submission reviewed",
    quote:
      "Open My Projects, see exactly which task is next, submit your work and get feedback tied to that very submission. No chasing messages to find out where you stand.",
    point: "The intern view",
  },
  {
    role: "Mentor",
    icon: UserCheck,
    badge: "Interns at a glance",
    quote:
      "Assign tasks, see who has submitted and who needs a nudge, and leave structured feedback in a couple of clicks, all from one console instead of five different tools.",
    point: "The mentor view",
  },
  {
    role: "Admin",
    icon: ShieldCheck,
    badge: "Programme overview",
    quote:
      "Approve new mentors, manage accounts and set storage quotas, then check one overview to see whether anything across the programme needs attention.",
    point: "The admin view",
  },
  {
    role: "Colleges & partners",
    icon: School,
    badge: "Progress visible",
    quote:
      "Progress is shown as simple charts, milestones and achievements, so following a learner's journey does not mean collecting updates from spreadsheets.",
    point: "The partner view",
  },
];

/* ---------- FAQs ---------- */
export const HOME_FAQS = [
  {
    q: "What is the Loyanox Mentor Platform?",
    a: "A workspace where interns, mentors and admins run an internship programme together: projects, tasks, submissions, feedback, progress and files in one place. It is built by Loyanox, a web development and design company.",
  },
  {
    q: "Is registration on the platform free?",
    a: "Yes. You can create an Intern or Mentor account without any fee. Mentor accounts are approved by an admin before they get access, which keeps the programme safe for everyone.",
  },
  {
    q: "How do mentors get approved?",
    a: "Mentors sign up with their details and an admin reviews the request. You are notified once your account is approved, and then you can create projects and add interns.",
  },
  {
    q: "What happens when I resubmit my work?",
    a: "Every submission is kept as a new version. Mentors see the latest version and the history, so feedback always matches the exact work it is about.",
  },
  {
    q: "Who can see my work and files?",
    a: "Your assigned mentor and the programme admins. Access follows your role, and files live in storage that admins manage with clear limits.",
  },
];

export const CONTACT_FAQS = [
  ...HOME_FAQS,
  {
    q: "Can colleges or training partners use the platform?",
    a: "Yes. Talk to the Loyanox team using the form on this page and we will help you set up mentors and interns for your programme.",
  },
  {
    q: "I forgot my password. What should I do?",
    a: "Use the login page to reset it. If you do not receive the email, write to the team and we will help you regain access.",
  },
];

export const TOPICS = [
  "Joining as an intern",
  "Joining as a mentor",
  "Running a programme for my college or company",
  "Account or login help",
  "Something else",
];

/* ---------- Guide page extras ---------- */
export const GUIDE_STATS = [
  { icon: Users, label: "3 role workspaces" },
  { icon: Settings2, label: "6 core tools" },
  { icon: Zap, label: "24h support reply" },
];

export const GUIDE_TIPS = [
  { icon: BookOpenCheck, title: "Complete your profile first", text: "Mentors and admins see it, and it unlocks a smoother start." },
  { icon: Building2, title: "Mentors wait for approval", text: "An admin approves mentor accounts before they can create projects." },
  { icon: BarChart3, title: "Progress updates itself", text: "Approved work and milestones move your charts automatically." },
  { icon: CheckCircle2, title: "Keep work in the platform", text: "Submitting here keeps every version and its feedback together." },
];
