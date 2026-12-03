import Link from "next/link";
import type { Metadata } from "next";
import { profile } from "@/app/data/portfolio";
import { createPageMetadata } from "@/app/lib/seo";
import { ProjectGrid } from "@/app/projects/project-grid";

export const metadata: Metadata = createPageMetadata(
  "Home",
  "Explore Wian's portfolio, selected projects, development skills, and contact details.",
  "/",
);

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <section className="grid gap-8 pb-16 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.28em] text-sky-300">Portfolio</p>
          <h1 className="max-w-xl text-5xl font-bold tracking-tight text-white md:text-6xl">
            I build thoughtful digital experiences that feel as good as they function.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/projects" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
              View projects
            </Link>
            <Link href="/contact" className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white">
              Contact me
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/50">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Profile</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">{profile.name}</h2>
          <p className="mt-2 text-sky-300">{profile.title}</p>
          <p className="mt-6 text-slate-300">{profile.location}</p>
          <div className="mt-8 space-y-3 text-sm text-slate-400">
            <a href={profile.github} target="_blank" rel="noreferrer" className="block hover:text-white">GitHub</a>
            {profile.linkedin ? (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="block hover:text-white">LinkedIn</a>
            ) : null}
            <a href={`mailto:${profile.email}`} className="block hover:text-white">Email</a>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Featured work</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Selected projects</h2>
          </div>
          <Link href="/projects" className="text-sm text-slate-300 hover:text-white">
            See all
          </Link>
        </div>

        <ProjectGrid />
      </section>
    </main>
  );
}
