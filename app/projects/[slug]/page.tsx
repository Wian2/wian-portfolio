import { createPageMetadata } from "@/app/lib/seo";
import { ProjectDetails } from "@/app/projects/[slug]/project-details";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return createPageMetadata(
    `${projectName} Case Study`,
    `Explore the ${projectName} project case study from Wian Brits' portfolio.`,
    `/projects/${slug}`,
  );
}

export function generateStaticParams() {
  return [{ slug: "portfolio-capstone" }];
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetails slug={slug} />;
}
