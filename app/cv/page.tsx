import Link from "next/link";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "CV",
  "View Wian Brits' curriculum vitae and download a copy.",
  "/cv",
);

export default function CvPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="rounded-3xl border border-subtle-border bg-surface p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">CV</p>
        <h1 className="mt-3 text-4xl font-bold text-heading">Curriculum Vitae</h1>

        <p className="mt-6 text-body-copy">
          Download my CV to view my experience, skills, and qualifications.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/wian-brits-cv.docx" download className="rounded-full bg-accent-button px-5 py-3 text-sm font-medium text-accent-button-text transition hover:bg-accent-button-hover">
            Download CV
          </a>
          <Link href="/contact" className="rounded-full border border-subtle-border px-5 py-3 text-sm font-medium text-body-copy transition hover:border-accent hover:text-heading">
            Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
