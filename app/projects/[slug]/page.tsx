import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.title} | Wian Portfolio` : "Project | Wian Portfolio",
    description: project ? project.summary : "Project details.",
  };
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10 flex items-center justify-between gap-4">
        <Link href="/projects" className="text-sm uppercase tracking-[0.2em] text-sky-300">
          ← Back to projects
        </Link>
      </div>

      <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/50">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-sky-300">Case study</p>
        <h1 className="text-4xl font-bold text-white">{project.title}</h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-200">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">Problem</h2>
            <p className="leading-7 text-slate-300">{project.problem}</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">Role</h2>
            <p className="leading-7 text-slate-300">{project.role}</p>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-semibold text-white">Outcome</h2>
          <p className="leading-7 text-slate-300">{project.outcome}</p>
        </section>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
            Live site
          </a>
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white">
            Repository
          </a>
        </div>
      </article>
    </main>
  );
}
