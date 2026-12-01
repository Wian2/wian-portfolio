import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/app/lib/supabase";

const siteUrl = "https://wian-portfolio.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", "/about", "/projects", "/skills", "/contact", "/cv"];

  const sitemapEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return sitemapEntries;

  const supabase = createClient<Database>(url, anonKey);
  const { data, error } = await supabase
    .from("projects")
    .select("slug, updated_at")
    .eq("is_published", true);

  if (error) {
    throw new Error(`Could not load projects for the sitemap: ${error.message}`);
  }

  return [
    ...sitemapEntries,
    ...data.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: new Date(project.updated_at),
    })),
  ];
}
