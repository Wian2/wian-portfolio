import type { Metadata } from "next";
import { ProjectDetails } from "@/app/projects/[slug]/project-details";

export const metadata: Metadata = {
  title: "Project | Wian Portfolio",
  description: "Published project case study from Wian's portfolio.",
};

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
