"use client";

import { useEffect, useRef, useState } from "react";
import { pop, yes } from "@/lib/chimes";
import { Icon, iconNames, type IconId } from "./art";
import { Hint, shuffle, type GameProps } from "./shared";

const faces: IconId[] = ["crown", "castle", "wand", "moon", "potion", "egg"];

/** Turn over two cards at a time and find the six pairs. */
export default function Pairs({ onWin }: GameProps) {
  const [cards] = useState(() => shuffle([...faces, ...faces]));
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<IconId[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const turn = (i: number) => {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i])) return;
    const now = [...open, i];
    setOpen(now);
    pop();
    if (now.length < 2) return;
    const match = cards[now[0]] === cards[now[1]];
    timer.current = setTimeout(
      () => {
        setOpen([]);
        if (!match) return;
        yes();
        setFound([...found, cards[i]]);
        if (found.length === 5) timer.current = setTimeout(onWin, 700);
      },
      match ? 500 : 1100,
    );
  };

  return (
    <div className="absolute inset-0 grid place-items-center px-3 pb-5 pt-26">
      <Hint done={found.length} of={6}>Find the matching magic cards.</Hint>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 min-[701px]:grid-cols-4" style={{ width: "min(92vw, 640px, 74svh)" }}>
        {cards.map((face, i) => {
          const done = found.includes(face);
          const up = done || open.includes(i);
          return (
            <button key={i} type="button" onClick={() => turn(i)} aria-label={up ? iconNames[face] : `Card ${i + 1}, face down`} className="aspect-square [perspective:700px]">
              <span className={`relative block size-full transition-transform duration-500 [transform-style:preserve-3d] ${up ? "[transform:rotateY(180deg)]" : "hover:-translate-y-1"}`}>
                <span className="absolute inset-0 grid place-items-center rounded-2xl border-4 border-[#fffaf2] bg-linear-to-br from-[#7a5fc7] to-[#4b5fae] shadow-xl [backface-visibility:hidden]">
                  <Icon id="star" className="w-2/5 opacity-90" />
                </span>
                <span className={`absolute inset-0 grid place-items-center rounded-2xl border-4 bg-[#fffaf2] shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)] ${done ? "border-[#ffd047]" : "border-[#b99af0]"}`}>
                  <Icon id={face} className="w-3/5" />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
