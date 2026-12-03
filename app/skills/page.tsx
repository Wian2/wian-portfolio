import Link from "next/link";
import { skills } from "@/app/data/portfolio";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Skills",
  "Explore Wian Brits' web development skills and evidence from portfolio projects.",
  "/skills",
);

export default function SkillsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-3xl border border-subtle-border bg-surface p-8 shadow-2xl shadow-slate-950/50">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Skills</p>
        <h1 className="mt-3 text-4xl font-bold text-heading">A practical toolkit for product development.</h1>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill) => (
            <article
              key={skill.name}
              className="rounded-2xl border border-subtle-border bg-surface-muted p-5 transition hover:border-accent hover:bg-surface"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-heading">{skill.name}</h2>
                <span aria-hidden="true" className="text-accent">↗</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-copy">{skill.detail}</p>
              <a
                href={skill.evidence}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {skill.evidenceLabel}
                <span className="sr-only"> for {skill.name} (opens in a new tab)</span>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/projects" className="rounded-full bg-accent-button px-5 py-3 text-sm font-medium text-accent-button-text transition hover:bg-accent-button-hover">
            Explore featured work
          </Link>
        </div>
      </div>
    </main>
  );
}
