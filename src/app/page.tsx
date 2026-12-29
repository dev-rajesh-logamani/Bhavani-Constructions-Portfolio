import projectsData from "@/data/projects.generated.json";
import type { Project } from "@/data/types";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  const projects = projectsData as Project[];
  return <HomeClient projects={projects} />;
}
