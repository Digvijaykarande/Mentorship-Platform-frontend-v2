import {
  Bell,
  Rocket,
  School,
  BookOpenCheck,
  ClipboardCheck,
  FolderKanban,
  GraduationCap,
  HardDrive,
  LineChart,
  MessageSquareText,
  ShieldCheck,
  UploadCloud,
  UserCheck,
  UserPlus,
} from "lucide-react";

/** Everything the public pages say lives here, so copy can change without touching layout code. */

export const SITE = {
  name: "Loyanox",
  product: "Mentor Platform",
  url: "https://loyanox.com",
  servicesUrl: "https://loyanox.com/services",
  email: "connect@loyanox.com",
  phones: [
    { label: "+91 70207 01560", href: "tel:+917020701560" },
    { label: "+91 99293 00533", href: "tel:+919929300533" },
  ],
  address: "Abhiyanta Nagar, Peth Colony, Peth, Maharashtra 415407",
  mapQuery: "LoyaNox, Abhiyanta Nagar, Peth Colony, Peth, Maharashtra 415407",
  tagline:
    "Engineering high-performance digital realities that redefine how the world interacts with technology.",
};

export const NAV_LINKS = [
  { href: "/welcome", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/help", label: "Help & Contact" },
];

export const EXPERTISE = [
  "Web Development",
  "SEO Optimization",
  "Web Re-designing",
  "Web Maintenance",
  "UI/UX Design",
];

export const AUDIENCES = [
  { icon: GraduationCap, title: "Students & freshers", text: "Turn an internship into a clear record of real, reviewed work." },
  { icon: UserCheck, title: "Mentors & team leads", text: "Assign tasks, review submissions and guide interns in one console." },
  { icon: ShieldCheck, title: "Programme admins", text: "Approve mentors, manage accounts and keep the programme healthy." },
  { icon: School, title: "Colleges & training partners", text: "Follow every learner's progress without chasing spreadsheets." },
  { icon: Rocket, title: "Startups & agencies", text: "Run a structured internship with the people and process you already have." },
];

export const WORKFLOW = [
  "Create account",
  "Get verified",
  "Complete profile",
  "Join a project",
  "Pick up a task",
  "Submit work",
  "Receive feedback",
  "Track progress",
];

/** true = yes, false = no, string = short note */
export const COMPARISON = [
  { feature: "Create your own account", intern: true, mentor: "After admin approval", admin: "Set up by Loyanox" },
  { feature: "See projects and tasks", intern: "Your own", mentor: "Your interns'", admin: false },
  { feature: "Submit work and versions", intern: true, mentor: false, admin: false },
  { feature: "Review work and give feedback", intern: "View feedback", mentor: true, admin: false },
  { feature: "Track progress", intern: "Your own", mentor: "Your interns'", admin: "Programme overview" },
  { feature: "Approve mentor accounts", intern: false, mentor: false, admin: true },
  { feature: "Manage all accounts", intern: false, mentor: false, admin: true },
  { feature: "Manage storage and quotas", intern: "Request more space", mentor: false, admin: true },
];

export const STATS = [
  { value: 3, suffix: "", label: "Role workspaces" },
  { value: 6, suffix: "", label: "Core tools" },
  { value: 24, suffix: "h", label: "Support reply" },
];

export const FEATURES = [
  {
    icon: FolderKanban,
    title: "Projects & tasks",
    text: "Every project is broken into clear tasks with owners, due dates and status, so nobody has to guess what is next.",
    tone: "text-primary-600 dark:text-primary-300 bg-primary-500/15",
  },
  {
    icon: UploadCloud,
    title: "Submit work, versioned",
    text: "Upload files or share links. Every resubmission is kept as a new version, so your history is never lost.",
    tone: "text-cyan-600 dark:text-cyan-300 bg-cyan-400/15",
  },
  {
    icon: MessageSquareText,
    title: "Mentor feedback",
    text: "Reviews, ratings and takeaways land in one place, tied to the exact work they are about.",
    tone: "text-indigo-300 bg-indigo-500/15",
  },
  {
    icon: LineChart,
    title: "Progress you can see",
    text: "Overall and per-project progress, milestones and achievements, shown as simple charts instead of spreadsheets.",
    tone: "text-emerald-600 dark:text-emerald-300 bg-emerald-500/15",
  },
  {
    icon: Bell,
    title: "Stay in the loop",
    text: "Notifications for new tasks, reviews and approvals keep interns and mentors in sync without chasing.",
    tone: "text-amber-600 dark:text-amber-300 bg-amber-500/15",
  },
  {
    icon: HardDrive,
    title: "Files & storage",
    text: "A tidy space for project resources, with clear limits and admin-managed storage for the whole programme.",
    tone: "text-sky-300 bg-sky-500/15",
  },
];

export const ROLES = [
  {
    id: "intern",
    label: "Intern",
    icon: GraduationCap,
    headline: "Do your best work, and get better at it.",
    summary:
      "Your workspace for everything in your internship: what to build, when it is due, and how you are doing.",
    points: [
      "See your projects, tasks and deadlines in one view",
      "Submit work as files or links and track every version",
      "Read mentor feedback and request a review when ready",
      "Watch your progress and achievements grow over time",
    ],
    firstSteps: [
      "Create your account as an Intern",
      "Complete your profile so your mentor knows you",
      "Open My Projects to see what you are assigned",
      "Submit your first piece of work",
    ],
    cta: { label: "Join as an intern", href: "/auth/register" },
  },
  {
    id: "mentor",
    label: "Mentor",
    icon: UserCheck,
    headline: "Guide interns without the busywork.",
    summary:
      "Plan projects, assign tasks and review submissions from one console built around how mentoring actually works.",
    points: [
      "Create projects and assign tasks to your interns",
      "Review submissions and leave structured feedback",
      "Spot interns who need attention at a glance",
      "Browse the mentor directory and share knowledge",
    ],
    firstSteps: [
      "Create your account as a Mentor",
      "Wait for an admin to approve your account",
      "Create a project and add your interns",
      "Assign the first task and start reviewing",
    ],
    cta: { label: "Join as a mentor", href: "/auth/register" },
  },
  {
    id: "admin",
    label: "Admin",
    icon: ShieldCheck,
    headline: "Run the whole programme with confidence.",
    summary:
      "Admins keep the platform healthy: approving mentors, managing accounts and keeping storage and payments in order.",
    points: [
      "Approve or decline new mentor accounts",
      "Manage every account across the platform",
      "Control storage providers and per-person quotas",
      "Keep an overview of payments and activity",
    ],
    firstSteps: [
      "Sign in with the admin account you were given",
      "Review pending mentor approvals",
      "Connect storage and set quotas",
      "Check the overview for anything that needs attention",
    ],
    cta: { label: "Admin sign in", href: "/auth/login" },
  },
];

export const JOURNEY = [
  {
    icon: UserPlus,
    title: "Create your account",
    text: "Choose Intern or Mentor, add your details and set a strong password. It takes about a minute.",
  },
  {
    icon: ShieldCheck,
    title: "Get verified",
    text: "Interns can start straight away. Mentor accounts are approved by an admin first, which keeps the programme trusted.",
  },
  {
    icon: BookOpenCheck,
    title: "Set up your workspace",
    text: "Complete your profile, then open your projects and tasks. Your dashboard shows exactly what needs you.",
  },
  {
    icon: UploadCloud,
    title: "Submit your work",
    text: "Attach files or paste a link, add notes for context and send it to your mentor in a couple of clicks.",
  },
  {
    icon: ClipboardCheck,
    title: "Review and feedback",
    text: "Mentors review each submission, rate it and leave takeaways. You can revise and resubmit as a new version.",
  },
  {
    icon: LineChart,
    title: "Track your growth",
    text: "Progress, milestones and achievements build up automatically into a record you can be proud of.",
  },
];

export const CHECKLIST = [
  "A valid email address you can access",
  "Your role: Intern or Mentor",
  "A few minutes to complete your profile",
  "Your mentor's name, if you are an intern (they will add you to projects)",
];

export const GOOD_TO_KNOW = [
  {
    icon: ShieldCheck,
    title: "Mentor approval",
    text: "Mentor accounts need an admin's approval before they can sign in. You will be able to log in as soon as it is approved.",
  },
  {
    icon: UploadCloud,
    title: "Nothing is overwritten",
    text: "Resubmitting work creates a new version. Earlier versions and their feedback stay available.",
  },
  {
    icon: HardDrive,
    title: "Storage has limits",
    text: "Each person has a storage quota set by an admin. You can request more space from your Storage page.",
  },
];

export const FAQS = [
  {
    q: "What is the Loyanox Mentor Platform?",
    a: "It is a workspace where interns, mentors and admins run an internship programme together: projects, tasks, submissions, feedback and progress all live in one place.",
  },
  {
    q: "Who can create an account?",
    a: "Interns and mentors can register themselves from the Create account page. Admin accounts are set up by the Loyanox team.",
  },
  {
    q: "Why can't I sign in as a mentor yet?",
    a: "New mentor accounts are reviewed by an admin. Once yours is approved you can sign in with the same email and password. If it has been a while, contact us and we will take a look.",
  },
  {
    q: "I forgot my password. What do I do?",
    a: "Email connect@loyanox.com from the address you registered with and our team will help you get back in.",
  },
  {
    q: "How do I submit my work?",
    a: "Open Submit Work from your dashboard, pick the task, attach your files or add a link, write a short note and send it. Your mentor is notified straight away.",
  },
  {
    q: "Can I resubmit after feedback?",
    a: "Yes. Resubmitting creates a new version, and your earlier versions with their feedback stay in your history.",
  },
  {
    q: "Is my work and data private?",
    a: "Your submissions are visible to you, your mentor and platform admins only. Public pages like this one never show programme data.",
  },
  {
    q: "Who builds and runs the platform?",
    a: "Loyanox, a digital studio that builds high-performance web platforms and SaaS products. You can learn more about our work at loyanox.com.",
  },
];

export const TOPICS = [
  "Getting started",
  "Account or sign-in",
  "Mentor approval",
  "Report a problem",
  "Partnership or enquiry",
  "Something else",
];
