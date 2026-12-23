"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSite } from "@/components/site-provider";
import CopyEmail from "@/components/ui/copy-email";
import { LampArt } from "@/components/ui/drawings";
import { projects } from "@/data/projects";
import { numbers, site } from "@/data/site";
import { skillGroups, skills } from "@/data/skills";
import { AnimationToggle, useMotion } from "@/components/motion";
import HackDialog, { type HackHandle } from "./hack-dialog";
import Rain from "./rain";
import Terminal from "./terminal";
import { Window } from "./window";

const jobs = ["Software Engineer", "Full stack developer", "AI engineer"];

/** Types a job title, deletes it, then types the next one, while animations run. */
function useTypedJobs(run: boolean) {
  const [text, setText] = useState(jobs[0]);
  const job = useRef(0);
  useEffect(() => {
    if (!run) return;
    let length = jobs[job.current].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      let pause = deleting ? 35 : 75;
      length += deleting ? -1 : 1;
      setText(jobs[job.current].slice(0, length));
      if (deleting && length === 0) {
        deleting = false;
        job.current = (job.current + 1) % jobs.length;
      } else if (!deleting && length === jobs[job.current].length) {
        deleting = true;
        pause = 2200;
      }
      timer = setTimeout(step, pause);
    };
    timer = setTimeout(step, 2500);
    return () => {
      clearTimeout(timer);
      // Stopped: show the whole title, never half a word.
      setText(jobs[job.current]);
    };
  }, [run]);
  return text;
}

const heading = "text-[clamp(28px,4vw,44px)] font-bold leading-[1.15] tracking-tight";
const pad = "px-[max(20px,calc((100vw-1120px)/2))]";

export default function HackerHome() {
  const { toggleLights } = useSite();
  const typing = useRef<HTMLParagraphElement>(null);
  const job = useTypedJobs(useMotion(typing));
  const hack = useRef<HackHandle>(null);
  const openHack = () => hack.current?.open();

  return (
    <div className="bg-page text-ink">
      <header
        className={`relative grid items-center gap-9 overflow-hidden bg-[radial-gradient(640px_520px_at_78%_55%,#0d5a3080,transparent)] pb-14 pt-[84px] lg:min-h-[min(760px,100svh)] lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] ${pad}`}
      >
        <Rain />
        <nav className="absolute left-[max(20px,calc((100vw-1120px)/2))] top-4 flex gap-x-4 text-[15px] sm:gap-x-6 sm:text-base">
          {[["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]].map(([label, href]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center text-soft hover:text-mist">
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleLights}
          className="absolute right-3.5 top-0 z-[4] w-[60px] origin-top animate-sway text-xs font-medium text-mist lg:right-[calc(max(20px,(100vw-1120px)/2)+505px)] lg:w-[78px] lg:text-[13px]"
        >
          <LampArt className="w-full overflow-visible drop-shadow-[0_0_10px_#2ee87a80] hue-rotate-[230deg] [&_.cone]:opacity-0" />
          Lights on
        </button>

        <div className="relative">
          <h1 className="-ml-[0.05em] animate-glitch whitespace-nowrap text-[22.5vw] font-bold leading-[0.95] tracking-[-0.075em] text-white [text-shadow:3px_0_#2ee87a,-3px_0_#0a8f6a] sm:text-[clamp(72px,11.5vw,148px)]">
            {site.name}
          </h1>
          <p ref={typing} className="mb-4 mt-3.5 min-h-[1.65em] text-[clamp(20px,2.4vw,27px)] font-bold text-mist">
            <span className="sr-only">{site.title}</span>
            <span aria-hidden="true">{job}</span>
            <span aria-hidden="true" className="ml-1.5 inline-block h-[1em] w-[0.55em] animate-blink bg-mist align-[-0.12em]" />
          </p>
          <p className="max-w-[42ch] text-[19px]">{site.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={openHack} className="hack-btn">
              Hack my site
            </button>
            <AnimationToggle className="inline-flex min-h-11 items-center text-soft underline underline-offset-5 hover:text-mist" />
          </div>
        </div>

        <Window title="hanaan.exe" status="running" className="relative max-w-[460px] lg:max-w-none">
          <div className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_62%,#14713d,#0a2a18_58%,#06100a)] px-3.5 pt-6 before:absolute before:inset-x-0 before:-top-[90px] before:z-[1] before:h-[90px] before:animate-scan before:bg-linear-to-b before:from-transparent before:to-mist/15 after:pointer-events-none after:absolute after:inset-0 after:bg-[repeating-linear-gradient(transparent_0_3px,#00000030_3px_5px)]">
            <Image
              src="/images/girl-black.webp"
              alt="Anime girl in a black hooded top working on a laptop at night, with a coffee, books and a moon"
              width={1200}
              height={1042}
              className="w-full origin-bottom animate-breathe"
            />
          </div>
        </Window>
      </header>

      <main>
        <dl className={`grid grid-cols-2 border-y border-line lg:grid-cols-4 ${pad}`}>
          {numbers.map((n) => (
            <div key={n.value} className="flex flex-col-reverse justify-end py-6 pr-5">
              <dt className="text-[15px] leading-snug text-soft">{n.label}</dt>
              <dd className="text-[clamp(30px,4vw,46px)] font-bold leading-[1.15] tracking-tight text-mist">{n.value}</dd>
            </div>
          ))}
        </dl>

        <section className={`grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-22 ${pad}`}>
          <div>
            <h2 className={heading}>Ask my terminal</h2>
            <p className="mt-4 max-w-[46ch]">It&apos;s real, so go on. Type a command or tap one. It knows who I am, what I&apos;ve built and how to reach me.</p>
          </div>
          <Terminal onHack={openHack} />
        </section>

        <section id="projects" className={`pb-16 lg:pb-22 ${pad}`}>
          <h2 className={heading}>Things I&apos;ve built</h2>
          <ul className="mt-8 border-t border-line">
            {projects.map((project) => (
              <li key={project.id} className="border-b border-line">
                <Link href={`/projects/#${project.id}`} className="group flex flex-col justify-between gap-x-4 px-1 py-4 hover:text-mist sm:flex-row sm:items-baseline">
                  <b className="text-[clamp(18px,2.4vw,24px)]">
                    <span aria-hidden="true" className="inline-block w-[1.4em] text-neon">&gt;</span>
                    <span className="underline-offset-6 group-hover:underline">{project.name.toLowerCase().replaceAll(" ", "-")}</span>
                  </b>
                  <span className="pl-9 text-sm text-soft sm:pl-0">{project.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className={`pb-16 lg:pb-22 ${pad}`}>
          <h2 className={heading}>My toolkit</h2>
          <p className="mt-3 text-soft">Tap a skill to see what I built with it.</p>
          <div className="mt-9 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-7 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group}>
                <h3 className="mb-3 font-bold text-neon">{group}</h3>
                <ul>
                  {skills
                    .filter((s) => s.group === group)
                    .map((s) => (
                      <li key={s.id}>
                        <Link href={`/skills/${s.id}`} className="flex min-h-12 items-center gap-2.5 text-[15px] underline-offset-5 hover:text-mist hover:underline sm:gap-3 sm:text-base">
                          <span className="grid size-9 flex-none place-items-center rounded-lg bg-[#f2f8f4]">
                            <Image src={`/logos/${s.id}.svg`} alt="" width={24} height={24} className="size-6 object-contain" />
                          </span>
                          {s.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={`grid items-center gap-10 bg-[radial-gradient(560px_380px_at_80%_60%,#0d5a3080,transparent)] py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:py-22 ${pad}`}>
          <div>
            <h2 className={heading}>Get in touch</h2>
            <p className="mb-5 mt-4 max-w-[46ch]">{site.contact}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={`mailto:${site.email}`} className="break-words py-2.5 text-[clamp(18px,2.6vw,28px)] font-bold text-mist underline underline-offset-5">
                {site.email}
              </a>
              <CopyEmail />
            </div>
            <div className="mt-3.5 flex flex-wrap gap-x-6">
              {site.links.map((link) => (
                <a key={link.label} href={link.href} className="group inline-flex min-h-11 items-center gap-2">
                  <span className="underline underline-offset-5 group-hover:text-mist">{link.label}</span>
                  {"note" in link && (
                    <span className="inline-flex items-center gap-1.5 border border-neon/60 px-2 py-0.5 text-xs font-bold text-neon">
                      <span aria-hidden="true" className="size-1.5 animate-dot rounded-full bg-neon" />
                      {link.note}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
          <Image src="/images/ok-black.webp" alt="The girl in her black hood, resting her head beside her laptop" width={836} height={656} className="w-full" />
        </section>
      </main>
      <HackDialog ref={hack} />
    </div>
  );
}
