import { ProjectGrid } from "@/app/projects/project-grid";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Projects",
  "Explore Wian Brits' project case studies and product work.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Projects</p>
        <h1 className="mt-3 text-4xl font-bold text-heading">Case studies and product work.</h1>
      </div>

      <ProjectGrid />
    </main>
  );
}
