import { notFound } from "next/navigation";
import projectsData from "@/data/projects.generated.json";
import type { Project } from "@/data/types";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";

const projects = projectsData as Project[];

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found — Bhavani Constructions" };
  return {
    title: `${project.title} — Bhavani Constructions`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = projects[idx];
  const prevProject =
    idx > 0
      ? {
          slug: projects[idx - 1].slug,
          title: projects[idx - 1].title,
          titleTa: projects[idx - 1].titleTa,
        }
      : null;
  const nextProject =
    idx < projects.length - 1
      ? {
          slug: projects[idx + 1].slug,
          title: projects[idx + 1].title,
          titleTa: projects[idx + 1].titleTa,
        }
      : null;

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
