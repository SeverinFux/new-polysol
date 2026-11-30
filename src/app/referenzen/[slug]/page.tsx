import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/projects/ProjectDetailPage";
import { getProject, projectsWithDetail } from "@/content/projects";

/*
 * Projekt-Unterseiten, z. B. /referenzen/krabx.
 * Es entsteht automatisch eine Seite für jedes Projekt mit `detail` in src/content/projects.ts.
 */

export function generateStaticParams() {
  return projectsWithDetail().map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps<"/referenzen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.detail) return {};
  return { title: `${project.name} – Referenz`, description: project.detail.metaDescription };
}

export default async function Page({ params }: PageProps<"/referenzen/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.detail) notFound();
  return <ProjectDetailPage project={project} detail={project.detail} />;
}
