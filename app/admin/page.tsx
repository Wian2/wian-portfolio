import { AdminWorkspace } from "@/app/admin/admin-workspace";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Admin",
  "Private portfolio administration for the site owner.",
  "/admin",
  true,
);

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <AdminWorkspace />
    </main>
  );
}
