"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { oops, tone, yes } from "@/lib/chimes";
import { Hint, type GameProps } from "./shared";
import { ink } from "./art";

const gems = [
  { label: "Pink crystal", colour: "#ff9fc0", note: 523, h: 250 },
  { label: "Yellow crystal", colour: "#ffd769", note: 659, h: 330 },
  { label: "Green crystal", colour: "#7fd6a4", note: 784, h: 290 },
  { label: "Blue crystal", colour: "#8fb6f5", note: 1047, h: 370 },
];
const LAST = 5;

/** The crystals sing a tune. Tap them in the same order. */
export default function Crystals({ onWin }: GameProps) {
  const [tune] = useState(() => Array.from({ length: LAST + 1 }, () => Math.floor(Math.random() * 4)));
  const [length, setLength] = useState(2);
  const [lit, setLit] = useState<number | null>(null);
  const [turn, setTurn] = useState<"listen" | "you" | "again" | "good">("listen");
  const place = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (f: () => void, ms: number) => void timers.current.push(setTimeout(f, ms));

  const sing = useCallback(
    (count: number) => {
      setTurn("listen");
      place.current = 0;
      for (let i = 0; i < count; i++) {
        later(() => {
          setLit(tune[i]);
          tone(gems[tune[i]].note, 0, 0.7);
        }, 500 + i * 750);
        later(() => setLit(null), 1000 + i * 750);
      }
      later(() => setTurn("you"), 500 + count * 750);
    },
    [tune],
  );

  useEffect(() => {
    const start = setTimeout(() => sing(2), 700);
    return () => {
      clearTimeout(start);
      timers.current.forEach(clearTimeout);
    };
  }, [sing]);

  const tap = (i: number) => {
    if (turn !== "you") return;
    setLit(i);
    later(() => setLit(null), 260);
    if (i !== tune[place.current]) {
      oops();
      setTurn("again");
      later(() => sing(length), 1300);
      return;
    }
    tone(gems[i].note, 0, 0.6);
    place.current++;
    if (place.current < length) return;
    setTurn("good");
    later(yes, 350);
    if (length === LAST) return later(onWin, 1000);
    setLength(length + 1);
    later(() => sing(length + 1), 1200);
  };

  return (
    <div className="absolute inset-0 flex items-end justify-center px-3 pb-10 pt-28">
      <Hint done={length - 2 + (turn === "good" && length === LAST ? 1 : 0)} of={LAST - 1}>
        {{ listen: "Listen to the crystals...", you: "Your turn! Tap the same tune.", again: "Nearly! Listen again.", good: "Beautiful!" }[turn]}
      </Hint>
      <div className="relative flex h-full max-h-[560px] w-full max-w-[860px] items-end justify-center gap-1 sm:gap-5">
        <div className="absolute inset-x-0 bottom-0 h-20 rounded-[50%] bg-[#4a3f8a] shadow-[inset_0_10px_0_#6d5fb8,0_20px_40px_#1b1c4466]" />
        {gems.map((g, i) => (
          <button key={g.label} type="button" onClick={() => tap(i)} aria-label={g.label} className={`relative mb-6 w-1/4 max-w-[170px] origin-bottom transition-transform duration-150 ${lit === i ? "scale-110" : ""}`}>
            <svg viewBox={`0 0 160 ${g.h}`} className="w-full overflow-visible" style={{ filter: lit === i ? `drop-shadow(0 0 26px ${g.colour}) drop-shadow(0 0 60px #fff) brightness(1.2)` : "drop-shadow(0 12px 12px #1b1c4455)" }} aria-hidden="true">
              <path d={`M80 6 138 66 122 ${g.h - 8}H38L22 66Z`} fill={g.colour} stroke={ink} strokeWidth="7" strokeLinejoin="round" />
              <path d={`M80 6 62 82 56 ${g.h - 12}H42L26 68Z`} fill="#fff" opacity=".45" />
              <path d={`M80 6l24 72 30-12M104 78l0 ${g.h - 92}`} fill="none" stroke="#fff" strokeWidth="5" opacity=".6" strokeLinejoin="round" />
              <circle cx="66" cy={g.h * 0.58} r="6" fill={ink} /><circle cx="96" cy={g.h * 0.58} r="6" fill={ink} />
              {lit === i ? <ellipse cx="81" cy={g.h * 0.66} rx="8" ry="10" fill={ink} /> : <path d={`M73 ${g.h * 0.65}c5 5 11 5 16 0`} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />}
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
