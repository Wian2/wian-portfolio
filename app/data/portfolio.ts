export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  outcome: string;
  repoUrl: string;
  liveUrl: string;
};

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
  { label: "CV", href: "/cv" },
];

export const skills = [
  { name: "Next.js", evidence: "https://github.com/Wian2/wian-portfolio" },
  { name: "React", evidence: "https://github.com/Wian2/wian-portfolio" },
  { name: "TypeScript", evidence: "https://github.com/Wian2/wian-portfolio" },
  { name: "Tailwind CSS", evidence: "https://github.com/Wian2/wian-portfolio" },
  { name: "GitHub", evidence: "https://github.com/Wian2/wian-portfolio" },
];

export const projects: Project[] = [
  {
    slug: "portfolio-capstone",
    title: "Portfolio Capstone",
    summary:
      "A personal portfolio in progress, designed to present my work and grow into a full-stack application.",
    role: "Full-stack developer, designer, product owner",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    problem:
      "I needed a polished portfolio that communicated my value, demonstrated practical engineering skills, and included a working admin workflow for project updates.",
    outcome:
      "The current milestone establishes the portfolio's routes, shared layout, and initial case-study structure. Supabase-backed content and owner-only administration are planned for a later milestone.",
    repoUrl: "https://github.com/Wian2/wian-portfolio.git",
    liveUrl: "https://wian-portfolio.vercel.app/",
  },
];

export const profile = {
  name: "Wian",
  title: "Junior Full-Stack Software Developer",
  location: "South Africa",
  bio:
    "I build modern web experiences with a focus on accessibility, performance, and meaningful product outcomes.",
  github: "https://github.com/Wian2",
  linkedin: "",
  email: "77britswian05@gmail.com",
};
