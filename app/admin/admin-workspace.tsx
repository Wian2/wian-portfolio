"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import {
  createSupabaseBrowserClient,
  portfolioOwnerId,
  type ProjectRow,
} from "@/app/lib/supabase";

type ProjectForm = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string;
  problem: string;
  outcome: string;
  next_steps: string;
  image_url: string;
  repo_url: string;
  live_url: string;
  sort_order: string;
  is_published: boolean;
};

const emptyForm: ProjectForm = {
  slug: "",
  title: "",
  summary: "",
  role: "",
  stack: "",
  problem: "",
  outcome: "",
  next_steps: "",
  image_url: "",
  repo_url: "",
  live_url: "",
  sort_order: "0",
  is_published: false,
};

const inputClass =
  "mt-2 w-full rounded-xl border border-subtle-border bg-field-background px-4 py-3 text-heading outline-none focus:border-accent";
const labelClass = "block text-sm font-medium text-body-copy";

function formFromProject(project: ProjectRow): ProjectForm {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    role: project.role,
    stack: project.stack.join(", "),
    problem: project.problem,
    outcome: project.outcome,
    next_steps: project.next_steps,
    image_url: project.image_url ?? "",
    repo_url: project.repo_url,
    live_url: project.live_url,
    sort_order: String(project.sort_order),
    is_published: project.is_published,
  };
}

export function AdminWorkspace() {
  const config = useMemo(() => createSupabaseBrowserClient(), []);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(config.client !== null);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formBusy, setFormBusy] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [error, setError] = useState<string | null>(config.error);
  const [notice, setNotice] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const client = config.client;
    if (!client) return;

    let active = true;
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setUser(session?.user ?? null);
        setAuthLoading(false);
      }
    });

    void client.auth.getUser().then(({ data, error: authError }) => {
      if (!active) return;

      if (authError && authError.name !== "AuthSessionMissingError") {
        setError(`Could not check the sign-in session: ${authError.message}`);
      }
      setUser(data.user);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [config]);

  useEffect(() => {
    const client = config.client;
    if (!client || user?.id !== portfolioOwnerId) return;

    let active = true;

    async function loadProjects(supabase: NonNullable<typeof client>) {
      const { data, error: queryError } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("title", { ascending: true });

      if (!active) return;

      if (queryError) {
        setError(`Could not load projects: ${queryError.message}`);
      } else {
        setProjects(data);
        setError(null);
      }

      setLoadingProjects(false);
    }

    void loadProjects(client);
    return () => {
      active = false;
    };
  }, [config, refreshKey, user?.id]);

  function updateForm<K extends keyof ProjectForm>(key: K, value: ProjectForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!config.client) return;

    setFormBusy(true);
    setError(null);
    setNotice(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const { error: signInError } = await config.client.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(`Could not sign in: ${signInError.message}`);
    }
    setFormBusy(false);
  }

  async function handleSignOut() {
    if (!config.client) return;
    const { error: signOutError } = await config.client.auth.signOut();
    if (signOutError) {
      setError(`Could not sign out: ${signOutError.message}`);
    } else {
      setError(null);
      setNotice("You have signed out.");
    }
  }

  async function handleSaveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!config.client || user?.id !== portfolioOwnerId) return;

    const sortOrder = Number(form.sort_order);
    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      setError("Display order must be a non-negative whole number.");
      return;
    }

    const values = {
      slug: form.slug.trim(),
      title: form.title.trim(),
      summary: form.summary.trim(),
      role: form.role.trim(),
      stack: form.stack
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      problem: form.problem.trim(),
      outcome: form.outcome.trim(),
      next_steps: form.next_steps.trim(),
      image_url: form.image_url.trim() || null,
      repo_url: form.repo_url.trim(),
      live_url: form.live_url.trim(),
      sort_order: sortOrder,
      is_published: form.is_published,
    };

    setFormBusy(true);
    setError(null);
    setNotice(null);

    const result = editingId
      ? await config.client
          .from("projects")
          .update(values)
          .eq("id", editingId)
      : await config.client.from("projects").insert(values);

    if (result.error) {
      setError(`Could not save project: ${result.error.message}`);
    } else {
      setNotice(editingId ? "Project updated." : "Project added.");
      setForm(emptyForm);
      setEditingId(null);
      setLoadingProjects(true);
      setRefreshKey((current) => current + 1);
    }

    setFormBusy(false);
  }

  async function handleDeleteProject(project: ProjectRow) {
    if (!config.client || user?.id !== portfolioOwnerId) return;
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) {
      return;
    }

    setError(null);
    setNotice(null);
    const { error: deleteError } = await config.client
      .from("projects")
      .delete()
      .eq("id", project.id);

    if (deleteError) {
      setError(`Could not delete project: ${deleteError.message}`);
    } else {
      setNotice("Project deleted.");
      setLoadingProjects(true);
      setRefreshKey((current) => current + 1);
      if (editingId === project.id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError(null);
    setNotice(null);
  }

  if (authLoading) {
    return <p className="text-muted-copy">Checking admin access…</p>;
  }

  if (!config.client) {
    return <p role="alert" className="text-warning">{config.error}</p>;
  }

  if (!user) {
    return (
      <section className="max-w-xl rounded-3xl border border-subtle-border bg-surface p-8">
        <h1 className="text-3xl font-bold text-heading">Admin sign in</h1>
        <p className="mt-3 text-body-copy">
          Sign in with the portfolio owner account to manage project entries.
        </p>
        {error ? <p role="alert" className="mt-5 text-warning">{error}</p> : null}
        <form onSubmit={handleSignIn} className="mt-6 space-y-5">
          <label className={labelClass}>
            Email
            <input
              className={inputClass}
              name="email"
              type="email"
              autoComplete="username"
              required
            />
          </label>
          <label className={labelClass}>
            Password
            <input
              className={inputClass}
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button
            className="rounded-full bg-accent-button px-5 py-3 text-sm font-semibold text-accent-button-text transition hover:bg-accent-button-hover disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={formBusy}
          >
            {formBusy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </section>
    );
  }

  if (user.id !== portfolioOwnerId) {
    return (
      <section className="max-w-xl rounded-3xl border border-subtle-border bg-surface p-8">
        <h1 className="text-3xl font-bold text-heading">Access denied</h1>
        <p className="mt-3 text-body-copy">
          This account is not authorized to manage this portfolio.
        </p>
        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="mt-6 rounded-full border border-subtle-border px-5 py-3 text-sm font-medium text-body-copy hover:border-accent hover:text-heading"
        >
          Sign out
        </button>
      </section>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-heading">Manage projects</h1>
          <p className="mt-2 text-body-copy">Signed in as the portfolio owner.</p>
        </div>
        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="rounded-full border border-subtle-border px-5 py-3 text-sm font-medium text-body-copy hover:border-accent hover:text-heading"
        >
          Sign out
        </button>
      </div>

      {error ? <p role="alert" className="text-warning">{error}</p> : null}
      {notice ? <p role="status" className="text-success">{notice}</p> : null}

      <section className="rounded-3xl border border-subtle-border bg-surface p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-heading">
          {editingId ? "Edit project" : "Add a project"}
        </h2>
        <form onSubmit={handleSaveProject} className="mt-6 grid gap-5 md:grid-cols-2">
          <label className={labelClass}>
            Title
            <input className={inputClass} value={form.title} onChange={(event) => updateForm("title", event.target.value)} required maxLength={200} />
          </label>
          <label className={labelClass}>
            URL slug
            <input className={inputClass} value={form.slug} onChange={(event) => updateForm("slug", event.target.value)} required maxLength={120} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" />
          </label>
          <label className={`${labelClass} md:col-span-2`}>
            Summary
            <textarea className={inputClass} value={form.summary} onChange={(event) => updateForm("summary", event.target.value)} required maxLength={1000} rows={3} />
          </label>
          <label className={labelClass}>
            Role
            <input className={inputClass} value={form.role} onChange={(event) => updateForm("role", event.target.value)} required maxLength={300} />
          </label>
          <label className={labelClass}>
            Technology stack (comma-separated)
            <input className={inputClass} value={form.stack} onChange={(event) => updateForm("stack", event.target.value)} />
          </label>
          <label className={`${labelClass} md:col-span-2`}>
            Problem
            <textarea className={inputClass} value={form.problem} onChange={(event) => updateForm("problem", event.target.value)} required maxLength={5000} rows={4} />
          </label>
          <label className={`${labelClass} md:col-span-2`}>
            Outcome
            <textarea className={inputClass} value={form.outcome} onChange={(event) => updateForm("outcome", event.target.value)} required maxLength={5000} rows={4} />
          </label>
          <label className={`${labelClass} md:col-span-2`}>
            Next steps
            <textarea className={inputClass} value={form.next_steps} onChange={(event) => updateForm("next_steps", event.target.value)} rows={3} />
          </label>
          <label className={labelClass}>
            Image URL
            <input className={inputClass} type="url" value={form.image_url} onChange={(event) => updateForm("image_url", event.target.value)} />
          </label>
          <label className={labelClass}>
            Repository URL
            <input className={inputClass} type="url" value={form.repo_url} onChange={(event) => updateForm("repo_url", event.target.value)} />
          </label>
          <label className={labelClass}>
            Live URL
            <input className={inputClass} type="url" value={form.live_url} onChange={(event) => updateForm("live_url", event.target.value)} />
          </label>
          <label className={labelClass}>
            Display order
            <input className={inputClass} type="number" min="0" step="1" value={form.sort_order} onChange={(event) => updateForm("sort_order", event.target.value)} required />
          </label>
          <label className="flex items-center gap-3 text-sm text-body-copy md:col-span-2">
            <input type="checkbox" checked={form.is_published} onChange={(event) => updateForm("is_published", event.target.checked)} className="size-4 accent-accent-button" />
            Publish this project on the public site
          </label>
          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button type="submit" disabled={formBusy} className="rounded-full bg-accent-button px-5 py-3 text-sm font-semibold text-accent-button-text transition hover:bg-accent-button-hover disabled:cursor-not-allowed disabled:opacity-60">
              {formBusy ? "Saving…" : editingId ? "Save changes" : "Add project"}
            </button>
            {editingId ? (
              <button type="button" onClick={cancelEdit} className="rounded-full border border-subtle-border px-5 py-3 text-sm font-medium text-body-copy hover:border-accent hover:text-heading">
                Cancel edit
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-heading">Project entries</h2>
        {loadingProjects ? <p className="mt-4 text-muted-copy">Loading projects…</p> : null}
        {!loadingProjects && projects.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-subtle-border bg-surface p-5 text-body-copy">
            There are no project entries yet.
          </p>
        ) : null}
        <ul className="mt-4 space-y-3">
          {projects.map((project) => (
            <li key={project.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-subtle-border bg-surface p-5">
              <div>
                <h3 className="font-semibold text-heading">{project.title}</h3>
                <p className="mt-1 text-sm text-muted-copy">
                  /{project.slug} · {project.is_published ? "Published" : "Draft"} · Order {project.sort_order}
                </p>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => { setEditingId(project.id); setForm(formFromProject(project)); setError(null); setNotice(null); }} className="rounded-full border border-subtle-border px-4 py-2 text-sm text-body-copy hover:border-accent hover:text-heading">
                  Edit
                </button>
                <button type="button" onClick={() => void handleDeleteProject(project)} className="rounded-full border border-danger-border px-4 py-2 text-sm text-danger hover:border-danger-border-hover">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
