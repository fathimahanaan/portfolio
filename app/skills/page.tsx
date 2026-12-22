import type { Metadata } from "next";
import { PageBody, PageFoot, PageHead, Section, SkillLinks } from "@/components/ui/detail";
import { skillGroups, skills } from "@/data/skills";

export const metadata: Metadata = { title: "My skills", description: "The 24 tools Hanaan works with, and what she built with each one." };

export default function SkillsPage() {
  return (
    <main>
      <PageHead kind="What I work with" title="My skills" summary="Tap a skill to see how I use it and what I built with it." />
      <PageBody>
        {skillGroups.map((group) => (
          <Section key={group} title={group}>
            <SkillLinks skills={skills.filter((skill) => skill.group === group)} />
          </Section>
        ))}
        <PageFoot all={{ href: "/projects", label: "All my projects" }} />
      </PageBody>
    </main>
  );
}
