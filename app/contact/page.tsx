import { ContactForm } from "./contact-form";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Contact",
  "Get in touch with Wian Brits about product, frontend, and full-stack development opportunities.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-subtle-border bg-surface p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Contact</p>
          <h1 className="mt-3 text-4xl font-bold text-heading">Let’s build something meaningful.</h1>
          <p className="mt-5 text-body-copy">
            I am open to product, frontend, and full-stack opportunities where design and engineering work together.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-body-copy">
            <li>Email: <a href="mailto:77britswian05@gmail.com" className="text-accent hover:text-accent-hover">77britswian05@gmail.com</a></li>
            <li>GitHub: <a href="https://github.com/Wian2" target="_blank" rel="noreferrer" className="text-accent hover:text-accent-hover">github.com/Wian2</a></li>
            <li>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/wian-brits-454b57453"
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:text-accent-hover"
              >
                linkedin.com/in/wian-brits-454b57453
              </a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
