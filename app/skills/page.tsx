import Link from "next/link";
import { skills } from "@/app/data/portfolio";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Skills",
  "Explore Wian's web development skills and evidence from portfolio projects.",
  "/skills",
);

export default function SkillsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/50">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Skills</p>
        <h1 className="mt-3 text-4xl font-bold text-white">A practical toolkit for product development.</h1>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill) => (
            <a
              key={skill.name}
              href={skill.evidence}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-700 bg-slate-950 p-5 transition hover:border-sky-500 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-white">{skill.name}</h2>
                <span className="text-sky-300">↗</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">Evidence link</p>
            </a>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/projects" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
            Explore featured work
          </Link>
        </div>
      </div>
    </main>
  );
}
