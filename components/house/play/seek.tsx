"use client";

import { useState } from "react";
import { pop, yes } from "@/lib/chimes";
import { Icon, ink } from "./art";
import { Hint, shuffle, type GameProps } from "./shared";

type Cover = "bush" | "mushroom" | "stump" | "rock";
const spots: { x: number; y: number; cover: Cover; size: number }[] = [
  { x: 14, y: 44, cover: "bush", size: 0.8 }, { x: 39, y: 40, cover: "stump", size: 0.75 }, { x: 64, y: 43, cover: "mushroom", size: 0.8 }, { x: 88, y: 41, cover: "bush", size: 0.8 },
  { x: 26, y: 23, cover: "mushroom", size: 1 }, { x: 52, y: 22, cover: "bush", size: 1 }, { x: 78, y: 22, cover: "rock", size: 1 },
  { x: 14, y: 3, cover: "rock", size: 1.15 }, { x: 46, y: 2, cover: "stump", size: 1.15 }, { x: 82, y: 2, cover: "bush", size: 1.2 },
];
const coats = ["#fff6dc", "#ffd0dc", "#cfe0ff", "#d9f3df", "#e6d8ff", "#ffe0b8"];

function Hiding({ cover }: { cover: Cover }) {
  const s = { stroke: ink, strokeWidth: 5, strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 160 130" className="relative w-full overflow-visible" aria-hidden="true">
      <ellipse cx="80" cy="124" rx="76" ry="9" fill="#1d3a3a" opacity=".35" />
      {cover === "bush" && (<><path d="M14 124a30 30 0 0 1 4-54 32 32 0 0 1 44-30 36 36 0 0 1 56 8 32 32 0 0 1 28 76Z" fill="#4f9d72" {...s} /><path d="M34 82c4-14 14-20 24-20M84 56c12-4 22 0 28 10" fill="none" stroke="#8fd0a0" strokeWidth="7" strokeLinecap="round" /></>)}
      {cover === "mushroom" && (<><path d="M56 70h48l8 54H48Z" fill="#fff3e0" {...s} /><path d="M8 78C8 32 44 14 80 14s72 18 72 64c-36 12-108 12-144 0Z" fill="#e8637a" {...s} /><g fill="#fff"><circle cx="48" cy="50" r="11" /><circle cx="92" cy="36" r="13" /><circle cx="122" cy="62" r="9" /></g></>)}
      {cover === "stump" && (<><path d="M28 44c4 40-2 62-14 80h132c-12-18-18-40-14-80Z" fill="#a8704c" {...s} /><ellipse cx="80" cy="44" rx="52" ry="17" fill="#f0cfa0" {...s} /><ellipse cx="80" cy="44" rx="26" ry="8" fill="none" stroke="#b98a5c" strokeWidth="4" /><path d="M50 76v30M108 72v24" stroke="#7a4a33" strokeWidth="5" strokeLinecap="round" /></>)}
      {cover === "rock" && (<><path d="M8 124 24 66 62 34l50 6 34 40 6 44Z" fill="#8f94bd" {...s} /><path d="M24 66l40 10 48-36M64 76l-6 46" fill="none" stroke="#c3c8e6" strokeWidth="6" strokeLinejoin="round" /></>)}
    </svg>
  );
}

/** Six little forest friends are hiding. They peek out now and then. */
export default function Seek({ onWin }: GameProps) {
  const [friends] = useState(() => shuffle(spots.map((_, i) => i)).slice(0, 6));
  const [found, setFound] = useState<number[]>([]);
  const [empty, setEmpty] = useState<number | null>(null);

  const look = (i: number) => {
    if (found.includes(i) || found.length === 6) return;
    if (!friends.includes(i)) {
      pop();
      setEmpty(i);
      return;
    }
    yes();
    setEmpty(null);
    setFound([...found, i]);
    if (found.length === 5) setTimeout(onWin, 1100);
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      <Hint done={found.length} of={6}>{empty !== null ? "Nobody here! Try another place." : found.length ? "You found one! Who else is hiding?" : "Find 6 friends hiding in the forest."}</Hint>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        <defs><linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8f7a" /><stop offset="1" stopColor="#7fc27f" /></linearGradient></defs>
        <g fill="#3a4a8c" opacity=".7">{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${i * 100 - 60} 520l70 -${250 + ((i * 53) % 110)} 70 ${250 + ((i * 53) % 110)}Z`} />)}</g>
        <g fill="#2c6b6b">{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 132 - 70} 540l84 -${200 + ((i * 71) % 100)} 84 ${200 + ((i * 71) % 100)}Z`} />)}</g>
        <path d="M0 490Q400 440 800 480T1600 470V900H0Z" fill="url(#grass)" />
        <path d="M0 680Q500 620 900 670T1600 640V900H0Z" fill="#94d08a" opacity=".55" />
      </svg>
      {Array.from({ length: 12 }, (_, i) => <i key={i} aria-hidden="true" className="twinkle absolute size-2 rounded-full bg-[#fff3a8] shadow-[0_0_14px_5px_#fff3a888]" style={{ left: `${(i * 31) % 97}%`, top: `${30 + ((i * 23) % 60)}%`, animationDelay: `${-i * 0.7}s` }} />)}
      {spots.map((s, i) => {
        const here = friends.includes(i);
        const out = found.includes(i);
        return (
          <button key={i} type="button" onClick={() => look(i)} aria-label={out ? "You found a friend here" : `Look behind the ${s.cover}, place ${i + 1}`} className="absolute -translate-x-1/2" style={{ left: `${s.x}%`, bottom: `${s.y}%`, width: `calc(clamp(84px, 13vw, 180px) * ${s.size})` }}>
            {here && (
              <span className={`absolute left-[20%] top-[8%] w-3/5 transition-transform duration-500 ${out ? "-translate-y-3/4" : ""}`}>
                <span className={`block ${out ? "animate-breathe" : "peek"}`} style={{ animationDelay: `${-friends.indexOf(i) * 1.9}s` }}>
                  <Icon id="spirit" colour={coats[friends.indexOf(i)]} className="w-full" />
                </span>
              </span>
            )}
            <span key={empty === i ? "shake" : "still"} className={`block ${empty === i ? "animate-[wobble_.3s_ease-in-out_2]" : ""}`}><Hiding cover={s.cover} /></span>
          </button>
        );
      })}
    </div>
  );
}
