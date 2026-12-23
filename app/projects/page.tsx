import type { Metadata } from "next";
import { PageBody, PageFoot, PageHead, ProjectCards } from "@/components/ui/detail";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "My projects", description: "Twelve projects by Hanaan, from live client work to AI." };

export default function ProjectsPage() {
  return (
    <main>
      <PageHead kind="What I have built" title="My projects" summary="Twelve projects, from live client work to AI. Tap one to see what I built." />
      <PageBody>
        <ProjectCards projects={projects} />
        <PageFoot all={{ href: "/skills", label: "All my skills" }} />
      </PageBody>
    </main>
  );
}
