export type ProjectCategory =
  | "featured"
  | "team"
  | "capstone"
  | "frontend"
  | "backend"
  | "mobile"
  | "ai";

export type Project = {
  name: string;
  eyebrow: string;
  summary: string;
  problem: string;
  role: string;
  stack: string[];
  highlights: string[];
  status: string;
  liveHref?: string;
  githubHref?: string;
  featured?: boolean;
  categories?: ProjectCategory[];
  proofLinks?: { label: string; href: string }[];
  screenshots?: string[];
  screenshotAlt?: string;
};

export const projects: Project[] = [
  {
    name: "OpenGradeLoop",
    eyebrow: "Individual project · AI education",
    summary:
      "An AI-powered K-12 math tutor that marks submitted work against curriculum rubrics, tracks mastery by topic, and points each learner to the next prerequisite worth practising.",
    problem:
      "A correct or incorrect final answer does not show which reasoning step or prerequisite is blocking a learner, so feedback and practice can easily miss the actual gap.",
    role: "Full-stack delivery across the Next.js learning app, FastAPI grading and tutor APIs, mastery and practice services, pgvector retrieval, and Celery workers.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Clerk",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Celery",
      "Redis",
      "Gemini",
    ],
    highlights: [
      "Criterion-level rubric feedback for typed and photographed math working",
      "Mastery scores, gap reports, and prerequisite-aware next steps by topic",
      "Adaptive practice plus a Socratic tutor with rendered math/visuals, markdown responses, and voice input",
    ],
    status: "Live app",
    liveHref: "https://opengradeloop.vercel.app/",
    githubHref: "https://github.com/ThamiRoneo/opengradeloop",
    featured: true,
    categories: ["featured", "ai", "backend"],
    screenshots: ["/assets/screenshots/opengradeloop-dashboard.png"],
    screenshotAlt:
      "opengradeloop dashboard showing curriculum mastery, focus topics and recent submissions.",
  },
  {
    name: "Straina",
    eyebrow: "Team project · Public health",
    summary:
      "An antimicrobial-resistance mapping platform that shows where resistant organisms emerge and which areas may become hotspots.",
    problem:
      "AMR information is spread across disconnected reports and dashboards. Health teams need one readable, time-aware view to act earlier.",
    role: "Frontend and backend: hotspot alerts and time exploration, users and sources APIs, admin screens and the offline hook.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Vercel"],
    highlights: [
      "Interactive map with time exploration and pathogen and antibiotic filters",
      "Role-based admin screens for users, roles and data sources",
      "80 tests across 17 files",
    ],
    status: "Live · team capstone",
    liveHref: "https://straina-eight.vercel.app/",
    githubHref: "https://github.com/analystmodikwe/Straina",
    categories: ["team"],
    screenshots: ["/assets/screenshots/straina-manage-users.png"],
    screenshotAlt:
      "Straina manage users screen showing profile roles and a role update control.",
    proofLinks: [
      { label: "View PR #66", href: "https://github.com/analystmodikwe/Straina/pull/66" },
    ],
  },
  {
    name: "StokvelOS",
    eyebrow: "Capstone · Financial inclusion",
    summary:
      "A mobile-first savings-group platform that gives South African stokvels a transparent ledger and a fair payout scheduler.",
    problem:
      "Stokvels often run on trust, cash books and spreadsheets. Members need a shared record of contributions, payouts and who is allowed to change what.",
    role: "Auth, groups, invitations, member management, settings and RLS-backed data access.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security"],
    highlights: [
      "Organiser and member permissions enforced in the database, not just in the UI",
      "Contributions, payouts, QR pass invites, and auto-refreshing mutation states across core flows",
      "72 database tests plus auth, stokvel and invite integration coverage",
    ],
    status: "Live app",
    liveHref: "https://stokvelos-mu.vercel.app",
    githubHref: "https://github.com/ThamiSithole/stokvelos",
    featured: true,
    categories: ["featured", "capstone"],
    screenshots: ["/assets/screenshots/stokvelos-home.png"],
    screenshotAlt:
      "StokvelOS organiser home showing the active cycle and a pending contribution alert.",
  },
  {
    name: "Riverside Community Hub",
    eyebrow: "Team project · Community services",
    summary:
      "A community platform for local programmes, room and equipment bookings, donations, membership, and role-based staff dashboards.",
    problem:
      "Community information is scattered across notices and word of mouth, so residents miss services they qualify for.",
    role: "Frontend and backend delivery with React, Node and Express, plus Supabase Auth and row level security.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Supabase", "Row Level Security"],
    highlights: [
      "Programme listings with a live donation campaign progress card",
      "Room and equipment bookings with member request flows",
      "Staff booking queue, inventory management, and role-based dashboards",
    ],
    status: "Live app",
    liveHref: "https://riverside-community-hub-platform.vercel.app/",
    githubHref: "https://github.com/ThamiRoneo/riverside-community-hub-platform",
    featured: true,
    categories: ["featured", "frontend", "backend"],
    screenshots: ["/assets/screenshots/riverside-community-hub-home.png"],
    screenshotAlt:
      "Riverside Community Hub home page showing community support, a current campaign progress card and featured programmes.",
  },
  {
    name: "Indlela MVP",
    eyebrow: "Individual project · Access to opportunity",
    summary:
      "A mobile-first job finder that treats transport affordability as a first-class filter for young job seekers in Rustenburg.",
    problem:
      "Job boards show distance, not fare cost. A first-time job seeker can spend money on an interview they cannot afford to reach.",
    role: "Product definition and app design: affordability-first feed, Dynamic Fare Index, fare reports and offline fare access.",
    stack: ["Expo", "TypeScript", "Supabase", "PostgreSQL", "Maestro"],
    highlights: [
      "Net Gain ranking: estimated wage minus estimated transport cost",
      "Crowdsourced fare reports per rank and route",
      "Jobs I can afford this week filter for low-data Android use",
    ],
    status: "MVP in development",
    githubHref: "https://github.com/ThamiRoneo/indlela-mvp",
    categories: ["mobile"],
    screenshots: ["/assets/screenshots/indlela-mvp-home.png"],
    screenshotAlt:
      "Indlela MVP home screen showing job opportunities ranked by net gain after estimated daily transport costs.",
  },
  {
    name: "Toro Coffee Redesign",
    eyebrow: "Individual project · Frontend",
    summary:
      "A redesign of a coffee storefront with a clearer visual hierarchy and a mobile-first layout.",
    problem:
      "The original storefront made browsing and finding products harder on small screens.",
    role: "Frontend redesign and heuristic audit.",
    stack: ["React", "Tailwind CSS", "Heuristic audit"],
    highlights: [
      "Updated responsive layout",
      "Heuristic usability review",
      "React and Tailwind implementation",
    ],
    status: "Live app",
    liveHref: "https://torocoffee.vercel.app/",
    githubHref: "https://github.com/ThamiRoneo/company-project1-toro",
    categories: ["frontend"],
    screenshots: ["/assets/screenshots/toro-coffee-redesign-home.png"],
    screenshotAlt:
      "Toro Coffee storefront home page screenshot.",
  },
  {
    name: "Portfolio site",
    eyebrow: "Individual project · Portfolio",
    summary:
      "This portfolio: a responsive Next.js site with typed project content, a grounded AI guide, and a reviewed delivery workflow.",
    problem:
      "A portfolio should show the work clearly on any screen without hiding the engineering decisions behind it.",
    role: "Design system, implementation, AI guide integration, and release workflow.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "GitHub Actions", "Vercel"],
    highlights: [
      "Typed project content powers both the UI and the grounded portfolio guide",
      "Floating guide with markdown replies, clickable page links, and a first-launch mascot intro",
      "CI, reviewed pull requests, and production deployment",
    ],
    status: "Live app",
    liveHref: "https://thami-sithole-portfolio.vercel.app",
    githubHref: "https://github.com/ThamiSithole/thami-sithole-portfolio",
    categories: ["frontend", "ai"],
    screenshots: ["/assets/screenshots/portfolio-site-home.png"],
    screenshotAlt:
      "Thami Sithole portfolio home page screenshot.",
  },
];
