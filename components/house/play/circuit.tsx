"use client";

import { useEffect, useRef, useState } from "react";
import { pop, yes } from "@/lib/chimes";
import { Icon, ink } from "./art";
import { Hint, type GameProps } from "./shared";

// Which sides a wire touches: 1 top, 2 right, 4 bottom, 8 left.
type Tile = { sides: number; turns: number };
type Board = { size: number; from: number; to: number; tiles: Tile[] };
const sizes = [3, 4, 5];
const turned = (t: Tile) => {
  let s = t.sides;
  for (let i = 0; i < t.turns % 4; i++) s = ((s << 1) | (s >> 3)) & 15;
  return s;
};

/** Finds every tile that has power, starting from the battery on the left. */
function flow({ size, from, to, tiles }: Board) {
  const power = new Set<number>();
  const queue = turned(tiles[from * size]) & 8 ? [from * size] : [];
  while (queue.length) {
    const i = queue.pop()!;
    if (power.has(i)) continue;
    power.add(i);
    const s = turned(tiles[i]);
    const x = i % size;
    const y = Math.floor(i / size);
    const go = (side: number, ok: boolean, next: number, back: number) => {
      if (s & side && ok && turned(tiles[next]) & back) queue.push(next);
    };
    go(1, y > 0, i - size, 4);
    go(2, x < size - 1, i + 1, 8);
    go(4, y < size - 1, i + size, 1);
    go(8, x > 0, i - 1, 2);
  }
  const end = to * size + size - 1;
  return { power, on: power.has(end) && Boolean(turned(tiles[end]) & 2) };
}

/** Makes a path first, so there is always an answer, then turns the tiles around. */
function make(size: number): Board {
  const any = (n: number) => Math.floor(Math.random() * n);
  const sides = Array.from({ length: size * size }, () => 0);
  const from = any(size);
  let y = from;
  for (let x = 0; x < size; x++) {
    sides[y * size + x] |= 8;
    const stop = any(size);
    while (y !== stop) {
      const down = stop > y;
      sides[y * size + x] |= down ? 4 : 1;
      y += down ? 1 : -1;
      sides[y * size + x] |= down ? 1 : 4;
    }
    sides[y * size + x] |= 2;
  }
  let board: Board;
  do board = { size, from, to: y, tiles: sides.map((s) => ({ sides: s || [3, 5, 7][any(3)], turns: any(4) })) };
  while (flow(board).on);
  return board;
}

/** Turn the wires so the power reaches the castle. */
export default function Circuit({ onWin }: GameProps) {
  const [step, setStep] = useState(0);
  const [board, setBoard] = useState(() => make(sizes[0]));
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const { power, on } = flow(board);

  const turn = (i: number) => {
    if (on) return;
    const next = { ...board, tiles: board.tiles.map((t, k) => (k === i ? { ...t, turns: t.turns + 1 } : t)) };
    setBoard(next);
    if (!flow(next).on) return pop();
    yes();
    timer.current = setTimeout(() => {
      if (step === sizes.length - 1) return onWin();
      setStep(step + 1);
      setBoard(make(sizes[step + 1]));
    }, 1500);
  };
  const row = (r: number) => ({ top: `${((r + 0.5) / board.size) * 100}%` });

  return (
    <div className="absolute inset-0 grid place-items-center px-3 pb-6 pt-26">
      <Hint done={step + (on ? 1 : 0)} of={sizes.length}>{on ? "The castle has power!" : "Turn the wires to power the castle."}</Hint>
      <div className="flex items-stretch" style={{ width: "min(94vw, 82svh, 720px)" }}>
        <div className="relative w-[17%] shrink-0">
          <svg viewBox="0 0 90 60" className="absolute right-0 w-full -translate-y-1/2 overflow-visible" style={row(board.from)} role="img" aria-label="Battery">
            <path d="M66 30h26" stroke="#ffd047" strokeWidth="12" /><path d="M4 8h60v44H4Z" fill="#7fd6a4" stroke={ink} strokeWidth="5" strokeLinejoin="round" /><path d="M64 20h8v20h-8Z" fill="#fff" stroke={ink} strokeWidth="4" /><path d="m38 12-16 20h11l-4 16 17-21H34Z" fill="#ffd047" stroke={ink} strokeWidth="3.500" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="grid flex-1 gap-1 rounded-3xl border-4 border-[#fffaf2] bg-[#191a3d] p-1.5 shadow-2xl" style={{ gridTemplateColumns: `repeat(${board.size}, 1fr)` }}>
          {board.tiles.map((t, i) => {
            const live = power.has(i);
            return (
              <button key={`${step}-${i}`} type="button" onClick={() => turn(i)} aria-label={`Wire, row ${Math.floor(i / board.size) + 1}, column ${(i % board.size) + 1}, ${live ? "has power" : "no power"}. Turn it`} className="aspect-square overflow-hidden rounded-xl bg-[#2b2d63] hover:bg-[#393c7e]">
                <svg viewBox="0 0 100 100" className="size-full transition-transform duration-200" style={{ transform: `rotate(${t.turns * 90}deg)` }} aria-hidden="true">
                  {[["#0e0f2a", 30], [live ? "#ffd047" : "#7d83c9", 18]].map(([colour, width]) => (
                    <g key={width} stroke={String(colour)} strokeWidth={width} strokeLinecap="round" className="transition-[stroke] duration-200">
                      {[1, 2, 4, 8].map((side, k) => t.sides & side ? <path key={side} d={["M50 50V-10", "M50 50H110", "M50 50V110", "M50 50H-10"][k]} /> : null)}
                    </g>
                  ))}
                  <circle cx="50" cy="50" r="7" fill={live ? "#fff" : "#4b5096"} />
                </svg>
              </button>
            );
          })}
        </div>
        <div className="relative w-[20%] shrink-0">
          <div className="absolute left-0 w-full -translate-y-1/2" style={row(board.to)}>
            <i className="absolute left-0 top-1/2 h-2.5 w-1/4 -translate-y-1/2" style={{ background: on ? "#ffd047" : "#7d83c9" }} />
            <Icon id="castle" className={`relative ml-[12%] w-[88%] transition-[filter] duration-700 ${on ? "animate-[happy_.5s_ease-in-out_2] drop-shadow-[0_0_26px_#ffe38a]" : "brightness-[.45]"}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
