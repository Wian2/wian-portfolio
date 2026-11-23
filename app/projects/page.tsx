import Link from "next/link";
import { projects } from "@/app/data/portfolio";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Projects</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Case studies and product work.</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article key={project.slug} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/30">
            <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Project</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{project.title}</h2>
            <p className="mt-4 text-slate-300">{project.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <Link href={`/projects/${project.slug}`} className="rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
                Case study
              </Link>
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white">
                Live
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
