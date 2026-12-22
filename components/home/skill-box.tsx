"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { skills } from "@/data/skills";
import { BoxArt } from "@/components/ui/drawings";
import { burst } from "@/lib/motion";
import { useGame } from "./game";

const tints = ["#fde3ec", "#ffe9dc", "#fff4d0", "#def3e6", "#daf3f0", "#dfeafd", "#ebe3fc"];
const rowHeight = 110;

/** A gift box. Open it and every skill flies out as a link to its own page. */
export default function SkillBox() {
  const { finish } = useGame();
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState(980);
  const stage = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const watcher = new ResizeObserver(() => setWidth(el.clientWidth));
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  const columns = width > 860 ? 8 : width > 520 ? 6 : 4;
  const rows = skills.length / columns;
  const gap = Math.min(132, width / columns);

  const toggle = () => {
    setOpen(!open);
    if (!open) {
      burst(box.current, 22);
      finish(4);
    }
  };

  return (
    <section id="skills" className="gutter relative overflow-hidden bg-linear-to-b from-page to-lav py-20 text-center">
      <h2 className="mb-3 text-[clamp(24px,3vw,30px)] font-bold leading-tight text-c3">What&apos;s in my skill box?</h2>
      <p>Tap the box to open it, then tap a skill to see what I built with it.</p>

      <div ref={stage} className="relative mt-2.5 transition-[height] duration-700" style={{ height: open ? rows * rowHeight + 420 : 340 }}>
        {skills.map((skill, k) => {
          const column = k % columns;
          const row = Math.floor(k / columns);
          const x = (column - (columns - 1) / 2) * gap;
          const y = -((rows - 1 - row) * rowHeight) - 200;
          return (
            <Link
              key={skill.id}
              href={`/skills/${skill.id}`}
              tabIndex={open ? 0 : -1}
              className={`group absolute bottom-[150px] left-1/2 z-[1] -ml-[42px] w-[84px] text-sm font-semibold transition-[transform,visibility] duration-700 ease-[cubic-bezier(.2,1.4,.4,1)] ${open ? "visible" : "invisible"}`}
              style={{
                transform: open ? `translate(${x}px, ${y}px)` : "translate(0, 40px) scale(.1)",
                transitionDelay: `${open ? 250 + k * 45 : (23 - k) * 14}ms`,
              }}
            >
              <span
                className={`mx-auto mb-1.5 grid size-[66px] place-items-center rounded-[22px] shadow-lg shadow-black/10 transition-transform duration-300 ease-spring group-hover:-rotate-6 group-hover:scale-118 ${open ? "animate-bob" : ""}`}
                style={{ background: tints[k % 7], animationDelay: `${k * -0.31}s` }}
              >
                <Image src={`/logos/${skill.id}.svg`} alt="" width={34} height={34} className="size-[34px] object-contain" />
              </span>
              {skill.name.replace(" CSS", "")}
            </Link>
          );
        })}
        <button
          ref={box}
          type="button"
          aria-expanded={open}
          onClick={toggle}
          className={`absolute bottom-0 left-1/2 z-[2] w-[270px] -translate-x-1/2 text-[17px] font-semibold ${open ? "box-open" : ""}`}
        >
          <BoxArt className="w-full overflow-visible" />
          {open ? "Put them back" : "Open the box"}
        </button>
      </div>

      <Link href="/skills" className="btn mt-8">
        See all my skills
      </Link>
    </section>
  );
}
