import { ProjectGrid } from "@/app/projects/project-grid";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Projects</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Case studies and product work.</h1>
      </div>

      <ProjectGrid />
    </main>
  );
}
