import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBody, PageFoot, PageHead, Points, Section, SkillLinks } from "@/components/ui/detail";
import ProjectPicture from "@/components/ui/project-picture";
import { getProject, projects } from "@/data/projects";
import { getSkill } from "@/data/skills";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).id);
  return { title: project?.name, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).id);
  if (!project) notFound();

  return (
    <main>
      <PageHead kind={project.kind} title={project.name} summary={project.summary}>
        <ProjectPicture id={project.id} className="w-full max-w-[380px] rounded-[22px] p-3.5 md:w-[340px] [&_svg]:h-[200px]" />
      </PageHead>
      <PageBody>
        <dl className="flex flex-wrap gap-x-14 gap-y-4">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-soft">{fact.label}</dt>
              <dd className="text-lg font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Section title="What I built">
          <Points items={project.built} />
        </Section>
        {project.hardPart && (
          <Section title="The hard part">
            <p className="max-w-[68ch] rounded-[20px] bg-m2 px-7 py-6 text-[19px]">{project.hardPart}</p>
          </Section>
        )}
        <Section title="Skills I used">
          <SkillLinks skills={project.skills.map((id) => getSkill(id)!)} />
        </Section>
        <PageFoot link={project.link} all={{ href: "/projects", label: "All my projects" }} />
      </PageBody>
    </main>
  );
}
