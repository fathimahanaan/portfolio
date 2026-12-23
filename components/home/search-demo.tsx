"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DatabaseArt } from "@/components/ui/drawings";
import { useSite } from "@/components/site-provider";
import { prefersCalm, tick } from "@/lib/motion";

const word = "chocolate";
const results = ["Chocolate cake", "Hot chocolate", "Chocolate mousse"];
const checks = ["Check the login token", "Check the user's role", "Validate the search", "Build the query"];

/** A small show of what happens between a click and an answer. */
export default function SearchDemo() {
  const { moving } = useSite();
  const [step, setStep] = useState({ active: -1, caption: "Done. The matches are back on screen." });
  const [typed, setTyped] = useState(word);
  const [waiting, setWaiting] = useState(false);
  const [running, setRunning] = useState(false);
  const lane = useRef<HTMLDivElement>(null);
  const packet = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const busy = useRef(false);
  const autoplayed = useRef(false);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const travel = useCallback(async (from: number, to: number, ms: number) => {
    const dot = packet.current;
    const area = lane.current;
    if (!dot || !area) return;
    const middle = (index: number) => {
      const a = area.getBoundingClientRect();
      const b = area.querySelectorAll("[data-stop]")[index].getBoundingClientRect();
      return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2];
    };
    dot.style.opacity = "1";
    await new Promise<void>((resolve) => {
      let passed = 0;
      let last = performance.now();
      const frame = (now: number) => {
        if (!alive.current) return resolve();
        if (!document.hidden) passed += now - last;
        last = now;
        const k = Math.min(passed / ms, 1);
        const s = k * k * (3 - 2 * k);
        const [ax, ay] = middle(from);
        const [bx, by] = middle(to);
        dot.style.transform = `translate(${ax + (bx - ax) * s}px, ${ay + (by - ay) * s}px)`;
        if (k < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
    dot.style.opacity = "0";
  }, []);

  const send = useCallback(async () => {
    if (busy.current) return;
    if (prefersCalm()) return;
    busy.current = true;
    setRunning(true);
    setWaiting(true);
    const show: [number, string, number, [number, number, number]?][] = [
      [1, "The API checks who you are before it does anything.", 1300, [1, 2, 850]],
      [2, "MongoDB looks through every recipe for a match.", 1300, [2, 1, 650]],
      [1, "The API tidies up the answer.", 700, [1, 0, 650]],
    ];
    setStep({ active: 0, caption: "You type a word and hit search." });
    for (let i = 0; i <= word.length && alive.current; i++) {
      setTyped(word.slice(0, i));
      await tick(75);
    }
    await tick(350);
    await travel(0, 1, 850);
    for (const [active, caption, pause, trip] of show) {
      if (!alive.current) return;
      setStep({ active, caption });
      await tick(pause);
      if (trip) await travel(...trip);
    }
    setWaiting(false);
    setStep({ active: 0, caption: "Done. The matches are back on screen." });
    await tick(1200);
    setStep((s) => ({ ...s, active: -1 }));
    setRunning(false);
    busy.current = false;
  }, [travel]);

  // Plays by itself the first time it is on screen, if animations are on.
  useEffect(() => {
    if (!moving || !lane.current || autoplayed.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || autoplayed.current) return;
        autoplayed.current = true;
        void send();
      },
      { threshold: 0.5 },
    );
    watcher.observe(lane.current);
    return () => watcher.disconnect();
  }, [send, moving]);

  const card = (index: number) =>
    `relative z-[1] rounded-[26px] bg-card p-5 transition duration-300 ease-spring md:min-h-[250px] ${
      step.active === index ? "-translate-y-2.5 shadow-2xl" : ""
    }`;

  return (
    <section id="search" className="gutter bg-sky py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div className="flex-[1_1_300px]">
          <h2 className="text-[clamp(24px,3vw,30px)] font-bold leading-tight text-c2">What happens when you hit search</h2>
          <p className="mt-3.5">This is the part I love building. Press the button and follow the request.</p>
        </div>
        <button type="button" className="btn" disabled={running} onClick={send}>
          Send a request
        </button>
      </div>

      <div ref={lane} className="relative grid gap-10 md:grid-cols-3 md:gap-[clamp(40px,6vw,76px)]">
        <div className="absolute left-1/2 top-[10%] h-4/5 border-l-5 border-dotted border-blue md:left-[16%] md:top-1/2 md:h-0 md:w-[68%] md:border-l-0 md:border-t-5" />
        <div
          ref={packet}
          className="absolute left-0 top-0 z-[2] -m-[17px] size-[34px] rounded-full border-6 border-white bg-rose opacity-0 shadow-lg transition-opacity duration-200"
        />
        <div data-stop className={card(0)}>
          <h3 className="mb-3.5 text-[17px] font-bold">Browser</h3>
          <div className="flex h-[42px] items-center gap-2.5 rounded-full bg-mint px-4 font-semibold">
            {typed}
            <span className="h-5 w-0.5 animate-blink bg-ink" />
          </div>
          <ul className="mt-3">
            {results.map((r) => (
              <li
                key={r}
                className={`mt-1.5 rounded-xl bg-lav px-3 py-1.5 text-[15px] transition duration-500 ease-spring ${waiting ? "-translate-x-6 opacity-20" : ""}`}
              >
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div data-stop className={card(1)}>
          <h3 className="mb-3.5 text-[17px] font-bold">API</h3>
          <ul>
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-2.5 py-1.5">
                <svg viewBox="0 0 22 22" aria-hidden="true" className="size-[22px] flex-none">
                  <circle cx="11" cy="11" r="11" className="fill-blue" />
                  <path d="m6 11 4 4 7-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div data-stop className={card(2)}>
          <h3 className="mb-3.5 text-[17px] font-bold">Database</h3>
          <DatabaseArt className={`mx-auto mb-2.5 mt-1 w-[120px] ${step.active === 2 ? "animate-shake" : ""}`} />
          <p className="text-center">13,500 recipes to look through</p>
        </div>
      </div>

      <p aria-live="polite" className="mt-7 min-h-8 text-[19px] font-semibold">
        {step.caption}
      </p>
      <p className="text-[15px] text-soft">A small demo of my Recipe App, with sample results.</p>
    </section>
  );
}
