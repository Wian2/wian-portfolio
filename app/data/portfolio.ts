export const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
  { label: "CV", href: "/cv" },
  { label: "Admin", href: "/admin" },
];

export const skills = [
  {
    name: "Next.js",
    detail:
      "I use App Router dynamic segments and route parameters for project case studies.",
    evidence: "https://github.com/Wian2/wian-portfolio/blob/main/app/projects/%5Bslug%5D/page.tsx#L22-L33",
    evidenceLabel: "View the dynamic route",
  },
  {
    name: "React",
    detail:
      "I use component state and effects to load projects and handle loading and error states.",
    evidence: "https://github.com/Wian2/wian-portfolio/blob/main/app/projects/project-grid.tsx#L11-L46",
    evidenceLabel: "View the project grid",
  },
  {
    name: "TypeScript",
    detail:
      "I define typed project records and insert/update values for the Supabase client.",
    evidence: "https://github.com/Wian2/wian-portfolio/blob/main/app/lib/supabase.ts#L3-L40",
    evidenceLabel: "View the project types",
  },
  {
    name: "Tailwind CSS",
    detail:
      "I define shared Tailwind v4 theme tokens for the site's light and dark palettes.",
    evidence: "https://github.com/Wian2/wian-portfolio/blob/main/app/globals.css#L1-L78",
    evidenceLabel: "View the theme tokens",
  },
  {
    name: "GitHub",
    detail:
      "I publish and maintain this portfolio's source in a public GitHub repository.",
    evidence: "https://github.com/Wian2/wian-portfolio/commits/main/",
    evidenceLabel: "View the project history",
  },
];

export const profile = {
  name: "Wian Brits",
  title: "Junior Full-Stack Software Developer",
  location: "South Africa",
  bio:
    "I build modern web experiences with a focus on accessibility, performance, and meaningful product outcomes.",
  github: "https://github.com/Wian2",
  linkedin: "https://www.linkedin.com/in/wian-brits-454b57453",
  email: "77britswian05@gmail.com",
};
