"use client";

export function ThemeToggle() {
  function toggleTheme() {
    const currentTheme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      console.error("Could not save the theme preference.", error);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-subtle-border px-3 py-2 text-xs font-medium text-body-copy transition hover:border-accent hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="theme-toggle-light" aria-hidden="true">☀ Light mode</span>
      <span className="theme-toggle-dark" aria-hidden="true">☾ Dark mode</span>
    </button>
  );
}
