import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectPicture from "@/components/ui/project-picture";
import Rich from "@/components/ui/rich";
import ShowMore from "@/components/ui/show-more";
import { Star } from "./game";

const FIRST = 4; // how many projects show before "See more"

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="group relative grid items-center gap-4 py-5 min-[701px]:grid-cols-[250px_minmax(0,1fr)] min-[701px]:gap-8">
      {project.id === "food" && <Star level={1} className="bottom-1 right-0" />}
      <Link href={`/projects/${project.id}`} tabIndex={-1} aria-hidden="true">
        <ProjectPicture
          id={project.id}
          className="rounded-[18px] p-3 transition-transform duration-300 ease-spring group-hover:-rotate-2 group-hover:scale-104 [&_svg]:h-[150px]"
        />
      </Link>
      <div>
        <h3 className="mr-3 inline text-[19px] font-bold">
          <Link href={`/projects/${project.id}`} className="underline decoration-1 underline-offset-5 hover:text-rose">
            {project.name}
          </Link>
        </h3>
        <span className={`whitespace-nowrap text-sm font-bold ${project.link ? "text-c4" : "text-c3"}`}>
          {project.link && <span aria-hidden="true" className="mr-1.5 inline-block size-2.5 animate-dot rounded-full bg-c4" />}
          {project.kind}
        </span>
        <p className="my-2 max-w-[78ch]">
          <Rich>{project.home}</Rich>
        </p>
        {project.link && (
          <a href={project.link.href} className="my-1 inline-block font-bold text-c1 underline underline-offset-5">
            {project.link.label}
          </a>
        )}
        <p className="flex flex-wrap gap-x-3.5 text-[15px] text-soft">
          {project.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </p>
      </div>
    </article>
  );
}

export default function Projects() {
  const first = projects.slice(0, FIRST);
  const rest = projects.slice(FIRST);

  return (
    <section id="projects" className="gutter overflow-clip pb-20 pt-5">
      <h2 className="text-[clamp(24px,3vw,30px)] font-bold leading-tight text-c4">Projects</h2>
      <p className="mb-6 mt-3">Eleven builds: live client work, AI models, cloud apps and a card game. Tap one to see more.</p>
      <Link href="/projects" className="btn mb-6">
        See all my projects
      </Link>

      {first.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}

      {rest.length > 0 && (
        <ShowMore count={rest.length}>
          {rest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ShowMore>
      )}
    </section>
  );
}