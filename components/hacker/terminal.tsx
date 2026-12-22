"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSite } from "@/components/site-provider";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Window } from "./window";

type Line = { text: string; typed?: boolean; href?: string };

const start: Line[] = [
  { text: "Welcome, stranger. Type help to start." },
  { text: "$ whoami", typed: true },
  { text: "Fathima Hanaan. Developer, AI engineer, night coder." },
];
const chips = ["whoami", "projects", "contact", "coffee", "sudo", "lights"];

/** A small terminal that really answers. */
export default function Terminal({ onHack }: { onHack: () => void }) {
  const { toggleLights } = useSite();
  const [lines, setLines] = useState(start);
  const [text, setText] = useState("");
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const commands: Record<string, () => Line[] | void> = {
    help: () => [{ text: "whoami, about, projects, skills, house, games, contact, coffee, sudo, hack, lights, clear" }],
    whoami: () => [start[2]],
    about: () => [
      { text: "A year building full stack apps at Tron Digital with React, Node.js, Express and MongoDB. My final-year dissertation was a carbon emission tracker with prediction, built in MERN. Now building an AI digital marketing platform." },
      { text: "Offline: gaming, cooking, styling, skateboarding and travelling." },
    ],
    projects: () => [...projects.map((p) => ({ text: p.name, href: `/projects/${p.id}` }))],
    skills: () => [
      { text: "JavaScript, TypeScript, Python, Java, React, Angular, Next.js, Node.js, MongoDB, Azure, and some Wireshark and Kali Linux." },
      { text: "See them all", href: "/skills" },
    ],
    games: () => [{ text: "Play magic games", href: "/house/play" }],
    house: () => [{ text: "Visit the dream house", href: "/house" }],
    contact: () => [{ text: site.email, href: `mailto:${site.email}` }],
    coffee: () => [{ text: "Error 418: the coffee is all gone." }],
    sudo: () => [{ text: "Nice try. Only Hanaan is admin here." }],
    hack: onHack,
    lights: () => {
      setTimeout(toggleLights, 500);
      return [{ text: "Turning the lights back on..." }];
    },
  };

  const run = (raw: string) => {
    const typed = raw.trim();
    setText("");
    if (!typed) return;
    const name = typed.toLowerCase().split(/\s+/)[0];
    if (name === "clear") return setLines([]);
    const answer = Object.hasOwn(commands, name)
      ? (commands[name]() ?? [])
      : [{ text: "I don't know that one. Type help to see what I know." }];
    setLines((all) => [...all, { text: `$ ${typed}`, typed: true }, ...answer]);
  };

  return (
    <div>
      <Window title="guest@hanaan">
        <div ref={screen} role="log" tabIndex={0} aria-label="Terminal output" className="h-[300px] overflow-auto break-words px-4 py-4 text-[15px]">
          {lines.map((line, i) =>
            line.href ? (
              <Link key={i} href={line.href} className="block text-neon underline underline-offset-4">
                {line.text}
              </Link>
            ) : (
              <p key={i} className={line.typed ? "text-mist" : undefined}>
                {line.text}
              </p>
            ),
          )}
        </div>
        <form
          className="flex items-center gap-2.5 border-t border-line px-4 focus-within:shadow-[inset_0_0_0_2px_#a8ffca]"
          onSubmit={(e) => {
            e.preventDefault();
            run(text);
          }}
        >
          <span aria-hidden="true" className="text-mist">$</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Type a command"
            placeholder="type help"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-h-[52px] flex-1 bg-transparent outline-none"
          />
        </form>
      </Window>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <button key={chip} type="button" onClick={() => run(chip)} className="min-h-11 border border-line px-4 text-[15px] font-medium text-mist hover:border-mist hover:bg-mist/10">
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
