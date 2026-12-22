"use client";

import { useEffect, useRef, useState } from "react";
import { oops, pop, tone, yes } from "@/lib/chimes";
import { Dragon, Icon, iconNames, ink, type IconId } from "./art";
import { Hint, shuffle, type GameProps } from "./shared";

const foods: IconId[] = ["berry", "cookie", "cheese", "apple"];
const TAPS = 5;
const cracks = ["M104 92l22 20-14 18 24 16", "M196 80l-20 24 18 16-22 22", "M60 156l30 8 6 24 28-4", "M236 160l-28 10-4 22-30-6", "M124 146l16 18 20-14 18 16 20-12"];

/** Tap the egg until it hatches, then give the baby dragon the food it is thinking of. */
export default function Egg({ onWin }: GameProps) {
  const [taps, setTaps] = useState(0);
  const [wishes] = useState(() => shuffle([...foods, foods[Math.floor(Math.random() * 4)]]));
  const [fed, setFed] = useState(0);
  const [says, setSays] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const hatched = taps >= TAPS;

  const tap = () => {
    setTaps(taps + 1);
    if (taps + 1 === TAPS) yes();
    else tone(330 + taps * 60, 0, 0.15);
  };
  const feed = (food: IconId) => {
    if (busy || fed === 5) return;
    setBusy(true);
    const right = food === wishes[fed];
    if (right) {
      pop();
      yes();
      setFed(fed + 1);
      setSays("Yum yum! She is growing.");
      if (fed === 4) timer.current = setTimeout(onWin, 1300);
    } else {
      oops();
      setSays("No thank you! Look at her bubble.");
    }
    if (!(right && fed === 4))
      timer.current = setTimeout(() => {
        setBusy(false);
        setSays("");
      }, 1000);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-end gap-4 px-3 pb-6 pt-28">
      <Hint done={hatched ? fed : taps} of={5}>{hatched ? says || "She is hungry! What does she want?" : taps ? "It is moving! Keep tapping." : "Tap the egg to wake the dragon."}</Hint>
      <div className="relative flex min-h-0 w-full max-w-[700px] flex-1 items-end justify-center">
        {!hatched ? (
          <button key={taps} type="button" onClick={tap} aria-label="Tap the egg" className={`h-full max-h-[440px] origin-bottom ${taps ? "animate-[wobble_.3s_ease-in-out_2]" : "animate-breathe"}`}>
            <svg viewBox="0 0 300 330" className="h-full overflow-visible drop-shadow-[0_16px_18px_#1b1c4455]" aria-hidden="true">
              <defs><radialGradient id="shell" cx=".38" cy=".28" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#c9f0dd" /><stop offset="1" stopColor="#7fc9a6" /></radialGradient></defs>
              <path d="M150 20c62 0 100 90 100 150 0 66-44 104-100 104S50 236 50 170C50 110 88 20 150 20Z" fill="url(#shell)" stroke={ink} strokeWidth="7" />
              <g fill="#5fb893" opacity=".75"><circle cx="110" cy="110" r="18" /><circle cx="196" cy="140" r="23" /><circle cx="112" cy="206" r="16" /><circle cx="168" cy="72" r="11" /><circle cx="180" cy="224" r="13" /></g>
              {cracks.slice(0, taps).map((d) => <path key={d} d={d} fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />)}
              <g fill="none" stroke={ink} strokeWidth="26" strokeLinecap="round"><path d="M22 262c60 50 196 50 256 0" /></g>
              <g fill="none" stroke="#c98f5c" strokeWidth="16" strokeLinecap="round"><path d="M22 262c60 50 196 50 256 0" /></g>
              <path d="M40 270l40-10M80 288l44-8M140 296l44-6M200 288l40-18" stroke="#8a5a3c" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </button>
        ) : (
          <>
            <div className="w-[min(78%,430px)] origin-bottom transition-transform duration-700" style={{ transform: `scale(${0.62 + fed * 0.076})` }}>
              <Dragon className={`w-full drop-shadow-[0_16px_18px_#1b1c4455] ${busy && says.startsWith("Yum") ? "animate-[happy_.5s_ease-in-out_2]" : ""}`} />
            </div>
            {fed < 5 && (
              <div role="img" aria-label={`She is thinking of: ${iconNames[wishes[fed]]}`} className="absolute right-[2%] top-[4%] grid size-24 place-items-center rounded-full bg-[#fffaf2] shadow-xl sm:size-36">
                <Icon id={wishes[fed]} className="w-3/5" />
                <i className="absolute -bottom-1 left-1 size-6 rounded-full bg-[#fffaf2]" /><i className="absolute -bottom-6 -left-4 size-3.5 rounded-full bg-[#fffaf2]" />
              </div>
            )}
          </>
        )}
      </div>
      <div className={`flex shrink-0 justify-center gap-2 rounded-3xl bg-[#fffaf2f2] p-3 shadow-2xl sm:gap-4 ${hatched ? "" : "invisible"}`}>
        {foods.map((f) => (
          <button key={f} type="button" onClick={() => feed(f)} className="grid w-[72px] justify-items-center gap-1 rounded-2xl p-2 font-bold text-[#352b47] transition-transform hover:-translate-y-1 sm:w-24">
            <Icon id={f} className="w-12 sm:w-16" />
            {iconNames[f]}
          </button>
        ))}
      </div>
    </div>
  );
}
