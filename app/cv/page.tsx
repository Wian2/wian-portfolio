import Link from "next/link";

export default function CvPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">CV</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Curriculum Vitae</h1>

        <div className="mt-8 space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">Summary</h2>
            <p className="mt-3 leading-7">
              Junior Full-Stack Software Developer with a focus on thoughtful product design, accessible interfaces, and reliable web experiences built in modern tooling.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Core strengths</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
              <li>Next.js, React, and TypeScript development</li>
              <li>Responsive, accessible user experience design</li>
              <li>Supabase-backed data and authentication flows</li>
              <li>Clean project structure and documentation</li>
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/cv.txt" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
            Download CV
          </a>
          <Link href="/contact" className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-400 hover:text-white">
            Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
