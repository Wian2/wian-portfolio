import Link from "next/link";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "CV",
  "View Wian's curriculum vitae and download a copy.",
  "/cv",
);

export default function CvPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">CV</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Curriculum Vitae</h1>

        <p className="mt-6 text-slate-300">
          Download my CV to view my experience, skills, and qualifications.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/wian-brits-cv.docx" download className="rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-400">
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
