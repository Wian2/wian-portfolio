"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  createSupabaseBrowserClient,
  type ProjectRow,
} from "@/app/lib/supabase";

export function ProjectGrid() {
  const config = useMemo(() => createSupabaseBrowserClient(), []);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(config.client !== null);
  const [error, setError] = useState<string | null>(config.error);

  useEffect(() => {
    const client = config.client;
    if (!client) return;

    let active = true;

    async function loadProjects(supabase: NonNullable<typeof client>) {
      const { data, error: queryError } = await supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("title", { ascending: true });

      if (!active) return;

      if (queryError) {
        setError(`Could not load projects: ${queryError.message}`);
      } else {
        setProjects(data);
      }

      setLoading(false);
    }

    void loadProjects(client);
    return () => {
      active = false;
    };
  }, [config]);

  if (loading) {
    return <p className="text-muted-copy">Loading projects…</p>;
  }

  if (error) {
    return (
      <p role="alert" className="rounded-2xl border border-warning-border bg-warning-background p-5 text-warning">
        {error}
      </p>
    );
  }

  if (projects.length === 0) {
    return (
      <p className="rounded-2xl border border-subtle-border bg-surface p-6 text-body-copy">
        No published projects are available yet.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.id}
          className="overflow-hidden rounded-3xl border border-subtle-border bg-surface shadow-xl shadow-slate-950/30"
        >
          {project.image_url ? (
            <Image
              src={project.image_url}
              alt={`${project.title} preview`}
              width={1200}
              height={675}
              unoptimized
              className="aspect-video w-full object-cover"
            />
          ) : null}
          <div className="p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">
              Project
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-heading">
              {project.title}
            </h2>
            <p className="mt-4 text-body-copy">{project.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-subtle-border bg-surface-muted px-2 py-1 text-xs text-body-copy"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/projects/${project.slug}`}
                className="rounded-full bg-accent-button px-4 py-2 text-sm font-medium text-accent-button-text transition hover:bg-accent-button-hover"
              >
                Case study
              </Link>
              {project.live_url ? (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-subtle-border px-4 py-2 text-sm font-medium text-body-copy transition hover:border-accent hover:text-heading"
                >
                  Live
                </a>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
