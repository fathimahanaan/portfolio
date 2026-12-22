"use client";

import { useEffect, useRef, useState } from "react";
import { oops, pop, yes } from "@/lib/chimes";
import { Dragon, Icon, ink } from "./art";
import { Hint, shuffle, type GameProps } from "./shared";

const bottles = [
  { id: "red", label: "Red", colour: "#ee5a5f" },
  { id: "yellow", label: "Yellow", colour: "#ffd23f" },
  { id: "blue", label: "Blue", colour: "#4a7be8" },
  { id: "white", label: "White", colour: "#ffffff" },
];
const mixes: Record<string, { name: string; colour: string }> = {
  "red+yellow": { name: "orange", colour: "#ff9a4d" },
  "blue+yellow": { name: "green", colour: "#6cc471" },
  "blue+red": { name: "purple", colour: "#a274e0" },
  "red+white": { name: "pink", colour: "#ff9fc0" },
  "blue+white": { name: "light blue", colour: "#a4ccff" },
  "white+yellow": { name: "light yellow", colour: "#fff0a0" },
};

/** Mix two colours in the cauldron to change the colour of the dragon. */
export default function Potions({ onWin }: GameProps) {
  const [orders] = useState(() => shuffle(Object.keys(mixes)).slice(0, 5));
  const [step, setStep] = useState(0);
  const [used, setUsed] = useState<string[]>([]);
  const [skin, setSkin] = useState("#8fd6b4");
  const [says, setSays] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const wanted = mixes[orders[Math.min(step, 4)]];
  const mixed = used.length === 2 ? mixes[[...used].sort().join("+")] : null;
  const liquid = mixed?.colour ?? bottles.find((b) => b.id === used[0])?.colour ?? "#5a4a8c";

  const pour = (id: string) => {
    if (used.length === 2 || used.includes(id) || step === 5) return;
    const now = [...used, id];
    setUsed(now);
    pop();
    if (now.length < 2) return;
    const key = [...now].sort().join("+");
    const right = key === orders[step];
    if (right) {
      yes();
      setSkin(mixes[key].colour);
      setSays(`Wow, she turned ${mixes[key].name}!`);
    } else {
      oops();
      setSays(`That made ${mixes[key].name}. Try again!`);
    }
    timer.current = setTimeout(() => {
      setUsed([]);
      setSays("");
      if (!right) return;
      setStep(step + 1);
      if (step === 4) onWin();
    }, 1700);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-end gap-4 px-3 pb-6 pt-28">
      <Hint done={step} of={5}>
        {says || (
          <span className="flex items-center justify-center gap-2.5">
            Make the dragon {wanted.name}
            <i className="size-7 shrink-0 rounded-full border-3 border-[#352b47]" style={{ background: wanted.colour }} />
          </span>
        )}
      </Hint>
      <div className="flex min-h-0 w-full max-w-[860px] flex-1 items-end justify-center gap-2 sm:gap-10">
        <Dragon colour={skin} className={`max-h-full w-[46%] max-w-[360px] ${mixed && mixed.name === wanted.name ? "animate-[happy_.5s_ease-in-out_2]" : ""}`} />
        <svg viewBox="0 0 320 300" className="max-h-full w-[48%] max-w-[370px] overflow-visible" role="img" aria-label="The magic cauldron">
          <g className="steam-up" fill="none" stroke={liquid} strokeWidth="12" strokeLinecap="round" opacity=".7">
            <path d="M120 70c-22-24 20-34 0-62" /><path d="M200 70c-22-24 20-34 0-62" />
          </g>
          <path d="M84 270l-20 26M236 270l20 26" stroke={ink} strokeWidth="16" strokeLinecap="round" />
          <path d="M34 106C10 190 50 284 160 284s150-94 126-178Z" fill="#4a4378" stroke={ink} strokeWidth="7" />
          <path d="M60 140c-10 50 10 96 46 118" fill="none" stroke="#8d85c4" strokeWidth="12" strokeLinecap="round" opacity=".6" />
          <ellipse cx="160" cy="104" rx="138" ry="34" fill="#6d64a8" stroke={ink} strokeWidth="7" />
          <ellipse cx="160" cy="108" rx="114" ry="23" fill={liquid} className="transition-[fill] duration-500" />
          <g fill="#fff" opacity=".65" className="beat origin-center"><circle cx="110" cy="104" r="9" /><circle cx="180" cy="112" r="12" /><circle cx="222" cy="102" r="7" /></g>
          <path d="M160 176l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3Z" fill="#ffd769" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex shrink-0 justify-center gap-2 rounded-3xl bg-[#fffaf2f2] p-3 shadow-2xl sm:gap-4">
        {bottles.map((b) => (
          <button key={b.id} type="button" onClick={() => pour(b.id)} disabled={used.includes(b.id)} className="grid w-[72px] justify-items-center gap-1 rounded-2xl p-2 font-bold text-[#352b47] transition-transform hover:-translate-y-1 disabled:opacity-35 sm:w-24">
            <Icon id="potion" colour={b.colour} className="w-12 sm:w-16" />
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
}
