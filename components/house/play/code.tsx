"use client";

import { useEffect, useRef, useState } from "react";
import { oops, pop, tone, yes } from "@/lib/chimes";
import { Dragon, Icon, ink } from "./art";
import { Hint, type GameProps } from "./shared";

type Way = "up" | "down" | "left" | "right";
const move: Record<Way, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

// D is the dragon, C is the crystal, # is a rock.
const levels = [
  [".....", ".....", "D..C.", ".....", "....."],
  [".....", "...C.", "...#.", "D....", "....."],
  ["...#C", ".#...", ".#.#.", "D#...", "....."],
  ["D#C..", ".##..", "...#.", ".#...", "....."],
];
const find = (level: string[], letter: string): [number, number] => {
  const y = level.findIndex((row) => row.includes(letter));
  return [level[y].indexOf(letter), y];
};

/** Write a little program, run it and fix the bugs. */
export default function Code({ onWin }: GameProps) {
  const [step, setStep] = useState(0);
  const [code, setCode] = useState<Way[]>([]);
  const [at, setAt] = useState<[number, number]>(() => find(levels[0], "D"));
  const [flip, setFlip] = useState(false);
  const [running, setRunning] = useState<number | null>(null);
  const [state, setState] = useState<"write" | "bug" | "short" | "good">("write");
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);

  const level = levels[step];
  const goal = find(level, "C");
  const busy = running !== null || state === "good";

  // The same move twice in a row is written as one line: dragon.right(2)
  const lines: { way: Way; times: number; from: number }[] = [];
  code.forEach((way, i) => {
    const last = lines.at(-1);
    if (last?.way === way) last.times++;
    else lines.push({ way, times: 1, from: i });
  });

  const home = () => {
    setAt(find(level, "D"));
    setFlip(false);
    setState("write");
  };
  const add = (way: Way) => {
    if (busy || code.length >= 14) return;
    pop();
    home();
    setCode([...code, way]);
  };
  const run = async () => {
    if (busy || !code.length) return;
    home();
    let [x, y] = find(level, "D");
    const rest = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    for (let i = 0; i < code.length; i++) {
      setRunning(i);
      await rest(i ? 60 : 350);
      if (!alive.current) return;
      const [dx, dy] = move[code[i]];
      if (dx) setFlip(dx < 0);
      const next = level[y + dy]?.[x + dx];
      if (!next || next === "#") {
        oops();
        setState("bug");
        setRunning(null);
        return;
      }
      x += dx;
      y += dy;
      setAt([x, y]);
      tone(392 + i * 40, 0, 0.15, 0.08);
      await rest(370);
      if (!alive.current) return;
      if (x === goal[0] && y === goal[1]) {
        yes();
        setState("good");
        setRunning(null);
        await rest(1200);
        if (!alive.current) return;
        if (step === levels.length - 1) return onWin();
        setStep(step + 1);
        setCode([]);
        setAt(find(levels[step + 1], "D"));
        setFlip(false);
        setState("write");
        return;
      }
    }
    oops();
    setRunning(null);
    setState("short");
  };

  const says = {
    write: step ? "Write code to reach the crystal." : "Tap the arrows to write code, then press Run.",
    bug: "Bump! There is a bug. Fix it and run again.",
    short: "Almost! Your code needs more steps.",
    good: "Your code works!",
  }[state];
  const arrow = (way: Way, turn: number, spot: string) => (
    <button type="button" onClick={() => add(way)} disabled={busy} aria-label={`Add ${way}`} className={`grid size-13 place-items-center rounded-2xl bg-[#8fb6f5] text-[#22305e] shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-50 ${spot}`}>
      <svg viewBox="0 0 24 24" className="w-7" style={{ transform: `rotate(${turn}deg)` }} aria-hidden="true"><path d="M12 3 21 13h-5v8H8v-8H3Z" fill="currentColor" /></svg>
    </button>
  );

  return (
    <div className="absolute inset-0 overflow-y-auto px-3 pb-5 pt-26">
      <Hint done={step + (state === "good" ? 1 : 0)} of={levels.length}>{says}</Hint>
      <div className="mx-auto flex min-h-full w-fit flex-wrap content-center items-center justify-center gap-4 min-[701px]:flex-nowrap min-[701px]:gap-7">
        <div className="relative grid aspect-square shrink-0 grid-cols-5 gap-1.5 rounded-3xl border-4 border-[#fffaf2] bg-[#2f7a66] p-2 shadow-2xl max-[700px]:w-[min(86vw,40svh)] min-[701px]:w-[min(46vw,60svh)]" role="img" aria-label={`Map. The dragon is in column ${at[0] + 1}, row ${at[1] + 1}. The crystal is in column ${goal[0] + 1}, row ${goal[1] + 1}.`}>
          {level.flatMap((row, y) =>
            [...row].map((cell, x) => (
              <div key={`${x}${y}`} className={`relative aspect-square rounded-xl ${(x + y) % 2 ? "bg-[#86cf95]" : "bg-[#9adca6]"}`}>
                {cell === "#" && (
                  <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true"><path d="M12 82 24 40 48 20l30 8 12 54Z" fill="#8f94bd" stroke={ink} strokeWidth="6" strokeLinejoin="round" /><path d="m24 40 26 8 28-20M50 48l-4 32" fill="none" stroke="#c3c8e6" strokeWidth="6" /></svg>
                )}
                {cell === "C" && <Icon id="crystal" colour="#ff9fc0" className={`absolute inset-[8%] w-[84%] drop-shadow-[0_0_14px_#ffd9ec] ${state === "good" ? "opacity-0" : "beat"}`} />}
              </div>
            )),
          )}
          <div className="pointer-events-none absolute left-2 top-2 h-[calc((100%-1rem)/5)] w-[calc((100%-1rem)/5)] transition-transform duration-300" style={{ transform: `translate(${at[0] * 100}%, ${at[1] * 100}%)` }}>
            <div style={{ transform: flip ? "scaleX(-1)" : undefined }}>
              <Dragon className={`w-full drop-shadow-md ${state === "bug" ? "animate-[wobble_.3s_ease-in-out_2]" : state === "good" ? "animate-[happy_.5s_ease-in-out_2]" : ""}`} />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-stretch gap-3 max-[700px]:w-full max-[700px]:justify-center min-[701px]:w-[290px] min-[701px]:flex-col">
          <div className="min-h-[148px] flex-1 rounded-2xl bg-[#191a3d] p-4 text-[15px] leading-relaxed text-[#cfe0ff] shadow-2xl max-[700px]:max-w-[190px] min-[701px]:min-h-[190px] min-[701px]:text-[17px]" aria-label="Your code">
            <span className="text-[#9aa0d8]">{"// my code"}</span>
            <ol>
              {lines.map((l) => {
                const on = running !== null && running >= l.from && running < l.from + l.times;
                return (
                  <li key={l.from} className={`-mx-1.5 rounded px-1.5 ${on ? "bg-[#ffd769] text-[#352b47]" : ""}`}>
                    dragon.<b className={on ? "" : "text-[#7fe0b0]"}>{l.way}</b>({l.times})
                  </li>
                );
              })}
              {!busy && <li aria-hidden="true" className="h-6"><i className="twinkle inline-block h-5 w-2.5 bg-[#7fe0b0] align-middle" /></li>}
            </ol>
          </div>
          <div className="grid justify-items-center gap-3">
            <div className="grid grid-cols-3 gap-1.5">
              {arrow("up", 0, "col-start-2")}
              {arrow("left", -90, "col-start-1 row-start-2")}
              {arrow("down", 180, "col-start-2 row-start-2")}
              {arrow("right", 90, "col-start-3 row-start-2")}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={run} disabled={busy || !code.length} className="min-h-12 rounded-2xl bg-[#ffd769] px-6 text-lg font-bold text-[#352b47] shadow-md disabled:opacity-60">Run</button>
              <button type="button" onClick={() => { home(); setCode(code.slice(0, -1)); }} disabled={busy || !code.length} className="min-h-12 rounded-2xl bg-[#fffaf2] px-4 font-bold text-[#352b47] shadow-md disabled:opacity-60">Undo</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
