import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/projects/ProjectDetailPage";
import { getLargeProject, largeProjects, projectDetail } from "@/content/projects";

/*
 * Projekt-Unterseiten, z. B. /referenzen/krabbix.
 * Es entsteht automatisch eine Seite für jedes grosse Projekt in src/content/projects.ts –
 * ausführlich mit `detail`, sonst als schlanke Fassung aus Titel, Beschreibung und Bild.
 */

export function generateStaticParams() {
  return largeProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/referenzen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getLargeProject(slug);
  if (!project) return {};
  return { title: `${project.titel} – Referenz`, description: projectDetail(project).metaDescription };
}

export default async function Page({ params }: PageProps<"/referenzen/[slug]">) {
  const { slug } = await params;
  const project = getLargeProject(slug);
  if (!project) notFound();
  return <ProjectDetailPage project={project} detail={projectDetail(project)} />;
}
