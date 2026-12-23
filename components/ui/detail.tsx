import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import type { Skill } from "@/data/skills";
import BackButton from "./back-button";
import ProjectPicture from "./project-picture";

const outline = "inline-flex min-h-[52px] items-center rounded-xl border-2 border-ink px-5 font-bold";

/** The coloured top of every skill and project page. */
export function PageHead({ kind, title, summary, children }: { kind: string; title: string; summary: string; children?: React.ReactNode }) {
  return (
    <header className="gutter bg-m2 pb-10 pt-5 md:pb-13">
      <BackButton className="min-h-[46px] rounded-xl bg-ink px-5 font-bold text-page">&lsaquo; Back</BackButton>
      <div className="mt-8 grid items-center gap-x-12 gap-y-7 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="mb-2 font-bold text-soft">{kind}</p>
          <h1 className="break-words text-[clamp(36px,6vw,62px)] font-bold leading-[1.08] tracking-tighter text-accent">{title}</h1>
          <p className="mt-4 max-w-[58ch] text-[19px]">{summary}</p>
        </div>
        {children}
      </div>
    </header>
  );
}

export function PageBody({ children }: { children: React.ReactNode }) {
  return <div className="gutter grid gap-12 pb-16 pt-10 md:pt-13">{children}</div>;
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-[clamp(23px,3vw,30px)] font-bold leading-tight">{title}</h2>
      {children}
    </section>
  );
}

export function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid max-w-[70ch] gap-3.5 text-[17px]">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[26px_minmax(0,1fr)] gap-2.5">
          <span aria-hidden="true" className="ml-1 mt-[9px] size-3 rotate-45 rounded bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function SkillLinks({ skills }: { skills: Skill[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {skills.map((skill) => (
        <Link
          key={skill.id}
          href={`/skills/${skill.id}`}
          className="inline-flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card py-2 pl-2.5 pr-4 font-semibold transition hover:-translate-y-0.5 hover:border-accent"
        >
          <span className="grid size-10 place-items-center rounded-[10px] bg-white">
            <Image src={`/logos/${skill.id}.svg`} alt="" width={26} height={26} className="size-[26px] object-contain" />
          </span>
          {skill.name}
        </Link>
      ))}
    </div>
  );
}

export function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="grid scroll-mt-6 grid-cols-[72px_minmax(0,1fr)] items-start gap-3.5 rounded-[20px] border border-line bg-card p-3.5 text-[15px] leading-normal transition target:border-accent target:ring-2 target:ring-accent/40 min-[480px]:grid-cols-[92px_minmax(0,1fr)] min-[480px]:items-center min-[480px]:gap-4 md:grid-cols-[130px_minmax(0,1fr)]"
        >
          <ProjectPicture id={project.id} className="mt-1 rounded-[14px] p-1.5 [&_svg]:h-[50px] min-[480px]:mt-0 min-[480px]:p-2 min-[480px]:[&_svg]:h-[62px] md:[&_svg]:h-[84px]" />
          <div>
            <h3 className="mb-0.5 text-[17px] font-bold leading-snug text-accent min-[480px]:mb-0 min-[480px]:text-lg min-[480px]:leading-normal">{project.name}</h3>
            <p className="text-soft">{project.summary}</p>
            {project.link && (
              <a href={project.link.href} className="inline-flex min-h-11 items-center font-bold text-c1 underline underline-offset-5">
                {project.link.label}
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function PageFoot({ all, link }: { all?: { href: string; label: string }; link?: Project["link"] }) {
  return (
    <div className="flex flex-wrap gap-3.5">
      {link && (
        <a href={link.href} className="inline-flex min-h-[52px] items-center rounded-xl bg-ink px-6 font-bold text-page">
          {link.label}
        </a>
      )}
      {all && (
        <Link href={all.href} className={outline}>
          {all.label}
        </Link>
      )}
      <Link href="/" className={outline}>
        Home
      </Link>
    </div>
  );
}
