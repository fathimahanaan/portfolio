"use client";

import { useEffect, useRef, useState } from "react";
import { BugArt } from "@/components/ui/drawings";
import { burst, isPaused, prefersCalm } from "@/lib/motion";
import { useGame } from "./game";

const colours = ["#f3a9c2", "#9dbaf0", "#b7a0f0", "#8fd4ae"];
const total = 8;
const topBar = 56;

// The fake lines of code behind the bugs: [indent, ...[width, colour]]
const code: [number, ...[number, string][]][] = [
  [0, [90, "#c9b8f7"], [140, "#9dbaf0"], [50, "#f3a9c2"]],
  [1, [120, "#8fd4ae"], [80, "#e2d8fa"]],
  [2, [70, "#f3a9c2"], [180, "#d3e2fb"], [40, "#c9b8f7"]],
  [2, [150, "#9dbaf0"], [60, "#8fd4ae"]],
  [1, [60, "#c9b8f7"], [110, "#f3a9c2"]],
  [2, [130, "#e2d8fa"], [90, "#9dbaf0"]],
  [3, [80, "#8fd4ae"], [120, "#d3e2fb"]],
  [2, [50, "#f3a9c2"]],
  [1, [160, "#c9b8f7"], [70, "#8fd4ae"]],
  [0, [40, "#9dbaf0"]],
];

type Bug = { x: number; y: number; vx: number; vy: number };

export default function BugGame() {
  const { finish } = useGame();
  const [round, setRound] = useState(0);
  const [caught, setCaught] = useState<number[]>([]);
  const [seconds, setSeconds] = useState("");
  const area = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bugs = useRef<Bug[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const startedAt = useRef(0);
  const playing = round > 0 && caught.length < total;

  const newGame = () => {
    const width = area.current?.clientWidth ?? 600;
    bugs.current = Array.from({ length: total }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      return {
        x: ((width - 64) * ((i % 4) + 0.2 + Math.random() * 0.6)) / 4,
        y: 70 + (i > 3 ? 170 : 0) + Math.random() * 90,
        vx: Math.cos(angle) * 70,
        vy: Math.sin(angle) * 70,
      };
    });
    startedAt.current = 0;
    setCaught([]);
    setRound((r) => r + 1);
  };

  // Moves the bugs around while the game is on screen.
  useEffect(() => {
    const box = area.current;
    if (!playing || !box) return;
    let frame = 0;
    let last = performance.now();
    let visible = true;
    const watcher = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    watcher.observe(box);
    const move = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = box.clientWidth - 64;
      const h = box.clientHeight - 64;
      const moving = visible && !isPaused() && !prefersCalm();
      bugs.current.forEach((bug, i) => {
        const el = buttons.current[i];
        if (!el || el.disabled) return;
        if (moving) {
          bug.x += bug.vx * dt;
          bug.y += bug.vy * dt;
        }
        if (bug.x < 0 || bug.x > w) bug.vx *= -1;
        if (bug.y < topBar || bug.y > h) bug.vy *= -1;
        bug.x = Math.max(0, Math.min(w, bug.x));
        bug.y = Math.max(topBar, Math.min(h, bug.y));
        el.style.transform = `translate(${bug.x}px, ${bug.y}px) rotate(${(Math.atan2(bug.vy, bug.vx) * 180) / Math.PI + 90}deg)`;
      });
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
    };
  }, [playing, round]);

  const catchBug = (i: number) => {
    if (caught.includes(i)) return;
    if (!startedAt.current) startedAt.current = performance.now();
    const now = [...caught, i];
    setCaught(now);
    if (now.length === total) {
      setSeconds(((performance.now() - startedAt.current) / 1000).toFixed(1));
      finish(3);
      requestAnimationFrame(() => burst(panel.current, 26));
    }
  };

  return (
    <section id="play" className="gutter relative overflow-hidden bg-mint py-20">
      <h2 className="text-[clamp(24px,3vw,30px)] font-bold leading-tight text-c4">Catch the bugs</h2>
      <p className="mb-10 mt-3.5">Every developer&apos;s real job. Tap all eight as fast as you can.</p>

      <div ref={area} className="relative h-[430px] overflow-hidden rounded-[18px] bg-card shadow-2xl shadow-black/10">
        <div className="flex h-[54px] items-center gap-2 bg-lav px-5 font-semibold">
          {["#f3a9c2", "#c9b8f7", "#8fd4ae"].map((c) => (
            <span key={c} className="size-3.5 rounded-full" style={{ background: c }} />
          ))}
          my-code.js
          <span className="ml-auto tabular-nums" aria-live="polite">
            {round ? caught.length : 0} of {total} caught
          </span>
        </div>
        <div aria-hidden="true" className="grid gap-4 px-7 py-6">
          {code.map(([indent, ...parts], i) => (
            <div key={i} className="flex h-3.5 gap-2.5" style={{ paddingLeft: indent * 34 }}>
              {parts.map(([width, colour], k) => (
                <span key={k} className="rounded-full" style={{ width, background: colour }} />
              ))}
            </div>
          ))}
        </div>

        {round > 0 &&
          bugs.current.map((bug, i) => (
            <button
              key={`${round}-${i}`}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              aria-label={`Bug ${i + 1}`}
              disabled={caught.includes(i)}
              onClick={() => catchBug(i)}
              className="absolute left-0 top-0 size-16 touch-manipulation p-1.5 disabled:pointer-events-none"
              style={{ transform: `translate(${bug.x}px, ${bug.y}px)` }}
            >
              <span className={`block size-full ${caught.includes(i) ? "animate-squash" : ""}`}>
                <BugArt color={colours[i % 4]} />
              </span>
            </button>
          ))}

        {!playing && (
          <div ref={panel} className="absolute inset-x-0 bottom-0 top-[54px] grid place-content-center justify-items-center gap-4 bg-card p-5 text-center">
            <h3 className="text-lg font-bold">{seconds && round ? `All fixed in ${seconds} seconds!` : "Ready to catch some bugs?"}</h3>
            <button type="button" className="btn" onClick={newGame}>
              {round ? "Play again" : "Start now"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
