import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageBody, PageFoot, PageHead, Points, ProjectCards, Section } from "@/components/ui/detail";
import { projectsUsing } from "@/data/projects";
import { getSkill, skills } from "@/data/skills";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => skills.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const skill = getSkill((await params).id);
  return { title: skill?.name, description: skill?.intro };
}

export default async function SkillPage({ params }: Props) {
  const skill = getSkill((await params).id);
  if (!skill) notFound();
  const used = projectsUsing(skill.id);

  return (
    <main>
      <PageHead kind={skill.group} title={skill.name} summary={skill.intro}>
        <div className="order-first grid size-26 place-items-center rounded-[32px] bg-white md:order-none md:size-37">
          <Image src={`/logos/${skill.id}.svg`} alt="" width={92} height={92} className="size-16 object-contain md:size-23" />
        </div>
      </PageHead>
      <PageBody>
        <Section title="How I use it">
          <Points items={skill.uses} />
        </Section>
        {used.length > 0 && (
          <Section title="What I built with it">
            <ProjectCards projects={used} />
          </Section>
        )}
        <PageFoot all={{ href: "/skills", label: "All my skills" }} />
      </PageBody>
    </main>
  );
}
