import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-amber-300">Admin</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Content management is planned</h1>
        <p className="mt-5 max-w-2xl text-slate-300">
          This is a public planning placeholder, not a protected admin area. Supabase Auth and owner-only row-level security are planned for the W33 milestone.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
            <h2 className="text-lg font-semibold text-white">Project entries</h2>
            <p className="mt-2 text-sm text-slate-400">Create, update, and remove portfolio case studies.</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
            <h2 className="text-lg font-semibold text-white">Contact submissions</h2>
            <p className="mt-2 text-sm text-slate-400">Review inbound enquiries in a secure dashboard.</p>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/projects" className="rounded-full border border-slate-600 px-5 py-3 text-sm font-medium text-slate-200 hover:border-slate-400 hover:text-white">
            Return to projects
          </Link>
        </div>
      </div>
    </main>
  );
}
