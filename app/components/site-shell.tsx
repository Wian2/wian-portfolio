import Link from "next/link";
import { navItems, profile } from "@/app/data/portfolio";
import { ThemeToggle } from "@/app/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-subtle-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-heading">
          {profile.name}
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
          <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-xs text-body-copy sm:gap-x-6 sm:text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-heading">
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-subtle-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-copy md:flex-row md:items-center md:justify-between">
        <p>© 2026 {profile.name}</p>
        <div className="flex gap-4">
          <Link href="/projects" className="hover:text-heading">Projects</Link>
          <Link href="/contact" className="hover:text-heading">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
