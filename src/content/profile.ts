export const profile = {
  name: "Thami Sithole",
  role: "AI-augmented software engineer",
  location: "Johannesburg, South Africa",
  summary:
    "Thami works across frontend, backend and data, with a focus on accessible interfaces, clear product decisions and release engineering.",
  focusAreas: [
    {
      title: "Frontend",
      body: "Accessible, mobile-first interfaces in React and Next.js with states that match the product spec exactly.",
    },
    {
      title: "Backend & data",
      body: "PostgreSQL and Supabase with Row Level Security, so permissions survive beyond the screen layer.",
    },
    {
      title: "Release engineering",
      body: "GitHub Actions, protected main branches, reviewed pull requests and deployments that stay repeatable.",
    },
  ],
  toolkit: [
    "TypeScript",
    "React",
    "Next.js",
    "Expo",
    "Tailwind CSS",
    "Vite",
    "Node.js",
    "Express",
    "FastAPI",
    "PostgreSQL",
    "Supabase",
    "Clerk",
    "pgvector",
    "Celery",
    "Redis",
    "Gemini",
    "Groq",
    "Vitest",
    "Playwright",
    "GitHub Actions",
    "Vercel",
  ],
  workingStyle: [
    "Small, reviewable changes with tests and a clear reason for each pull request.",
    "Frontend and backend work that respects the same product rules.",
    "Release discipline: CI, protected main branches and repeatable deployments.",
  ],
  availability:
    "Open to collaboration, code review and roles where careful engineering and clear product thinking matter.",
  contacts: {
    email: "Thamironeo.sithole@gmail.com",
    linkedin: "https://www.linkedin.com/in/thami-sithole-71566b143/",
    github: "https://github.com/ThamiRoneo",
  },
  sitePages: [
    { label: "Home", href: "/", purpose: "Introduction, featured projects and working principles." },
    { label: "About", href: "/about", purpose: "Background, focus areas and toolkit." },
    { label: "Projects", href: "/projects", purpose: "Full project list with problems, roles, stacks and verification links." },
    { label: "Contact", href: "/contact", purpose: "Email and public work/LinkedIn links." },
  ],
} as const;
