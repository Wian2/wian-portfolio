export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Contact</p>
          <h1 className="mt-3 text-4xl font-bold text-white">Let’s build something meaningful.</h1>
          <p className="mt-5 text-slate-300">
            I am open to product, frontend, and full-stack opportunities where design and engineering work together.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            <li>Email: <a href="mailto:77britswian05@gmail.com" className="text-sky-300 hover:text-sky-200">77britswian05@gmail.com</a></li>
            <li>GitHub: <a href="https://github.com/Wian2" target="_blank" rel="noreferrer" className="text-sky-300 hover:text-sky-200">github.com/Wian2</a></li>
            <li>LinkedIn: not available yet</li>
          </ul>
        </div>

        <form className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/50">
          <p className="mb-5 text-sm text-amber-200">
            The contact form is not active yet. Please email me directly for now.
          </p>
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm text-slate-200">
              Name
              <input className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-sky-500" placeholder="Your name" />
            </label>

            <label className="grid gap-2 text-sm text-slate-200">
              Email
              <input type="email" className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-500" placeholder="you@example.com" />
            </label>

            <label className="grid gap-2 text-sm text-slate-200">
              Message
              <textarea rows={5} className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-500" placeholder="Tell me a bit about the role or project." />
            </label>

            <button type="button" disabled className="mt-2 cursor-not-allowed rounded-full bg-slate-700 px-5 py-3 text-sm font-medium text-slate-300">
              Coming in W35
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
