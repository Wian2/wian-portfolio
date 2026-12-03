import Link from "next/link";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "About",
  "Learn about Wian, a Junior Full-Stack Software Developer focused on accessible, high-quality digital products.",
  "/about",
);

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/50">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">About</p>
        <h1 className="mt-3 text-4xl font-bold text-white">I build practical, human-centred web products.</h1>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-5 text-slate-300">
            <p className="leading-7">
              I am a Junior Full-Stack Software Developer focused on creating accessible, high-quality digital experiences that solve real problems. I enjoy turning ideas into polished interfaces and dependable applications that people can understand and trust.
            </p>
            <p className="leading-7">
              My work combines clean frontend design with solid backend thinking. I care about maintainable code, responsive experiences, and building products that feel professional from the first interaction to the final flow.
            </p>
            <p className="leading-7">
              I am especially interested in web apps that blend user experience with practical functionality, including dashboards, portfolio experiences, and content-driven products that need to communicate value clearly.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
            <h2 className="text-lg font-semibold text-white">Profile</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>Role: Junior Full-Stack Software Developer</li>
              <li>Focus: Product UI, performance, and quality</li>
              <li>Tools: Next.js, React, TypeScript, Tailwind, Supabase</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/projects" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
            View projects
          </Link>
          <Link href="/contact" className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white">
            Get in touch
          </Link>
        </div>
      </div>
    </main>
  );
}
