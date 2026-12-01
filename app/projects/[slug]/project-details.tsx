"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  createSupabaseBrowserClient,
  type ProjectRow,
} from "@/app/lib/supabase";

export function ProjectDetails({ slug }: { slug: string }) {
  const config = useMemo(() => createSupabaseBrowserClient(), []);
  const [project, setProject] = useState<ProjectRow | null>(null);
  const [loading, setLoading] = useState(config.client !== null);
  const [error, setError] = useState<string | null>(config.error);

  useEffect(() => {
    const client = config.client;
    if (!client) return;

    let active = true;

    async function loadProject(supabase: NonNullable<typeof client>) {
      const { data, error: queryError } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (!active) return;

      if (queryError) {
        setError(`Could not load this project: ${queryError.message}`);
      } else {
        setProject(data);
      }

      setLoading(false);
    }

    void loadProject(client);
    return () => {
      active = false;
    };
  }, [config, slug]);

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-slate-400">Loading project…</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p role="alert" className="text-amber-200">{error}</p>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-slate-300">This published project could not be found.</p>
        <Link href="/projects" className="mt-6 inline-flex text-sky-300 hover:text-sky-200">
          Back to projects
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10">
        <Link href="/projects" className="text-sm uppercase tracking-[0.2em] text-sky-300">
          ← Back to projects
        </Link>
      </div>

      <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/50">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-sky-300">
          Case study
        </p>
        <h1 className="text-4xl font-bold text-white">{project.title}</h1>
        <p className="mt-5 leading-7 text-slate-300">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-200"
            >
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

        {project.next_steps ? (
          <section className="mt-10">
            <h2 className="mb-3 text-xl font-semibold text-white">Next steps</h2>
            <p className="leading-7 text-slate-300">{project.next_steps}</p>
          </section>
        ) : null}

        <div className="mt-10 flex flex-wrap gap-4">
          {project.live_url ? (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
            >
              Live site
            </a>
          ) : null}
          {project.repo_url ? (
            <a
              href={project.repo_url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white"
            >
              Repository
            </a>
          ) : null}
        </div>
      </article>
    </main>
  );
}
