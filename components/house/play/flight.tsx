"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { oops, yes } from "@/lib/chimes";
import { Dragon, Icon } from "./art";
import { Hint, type GameProps } from "./shared";

const GOAL = 12;
type Thing = { x: number; y: number; cloud: boolean; gone: boolean };

/** Fly the dragon with a finger, the mouse or the arrow keys. Clouds only take one star back. */
export default function Flight({ onWin, hoodie }: GameProps) {
  const [stars, setStars] = useState(0);
  const [bumped, setBumped] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const dragon = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const win = useRef(onWin);
  useEffect(() => {
    win.current = onWin;
  });

  useEffect(() => {
    const box = stage.current!;
    const keys = new Set<string>();
    const things: Thing[] = Array.from({ length: 8 }, (_, i) => ({ x: 1.05 + i * 0.24, y: 0.2 + ((i * 0.37) % 0.62), cloud: i % 4 === 3, gone: false }));
    let y = 0.5;
    let aim = 0.5;
    let count = 0;
    let safeUntil = 0;
    let last = performance.now();
    let frame = 0;

    const point = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      aim = (e.clientY - r.top) / r.height;
    };
    const down = (e: KeyboardEvent) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      keys.add(e.key);
    };
    const up = (e: KeyboardEvent) => keys.delete(e.key);

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = box.clientWidth;
      const h = box.clientHeight;
      const size = Math.min(300, w * 0.42);
      if (keys.has("ArrowUp")) aim -= dt * 0.9;
      if (keys.has("ArrowDown")) aim += dt * 0.9;
      aim = Math.min(0.86, Math.max(0.16, aim));
      y += (aim - y) * Math.min(1, dt * 6);
      const left = w * 0.06;
      dragon.current!.style.transform = `translate(${left}px, ${y * h - size * 0.55}px) rotate(${(aim - y) * 38}deg)`;

      const noseX = left + size * 0.66;
      const speed = Math.max(210, w * 0.2) / w;
      things.forEach((t, i) => {
        t.x -= speed * dt;
        if (t.x < -0.15) {
          t.x = Math.max(...things.map((o) => o.x)) + 0.24;
          t.y = 0.16 + Math.random() * 0.68;
          t.gone = false;
        }
        const dx = Math.abs(t.x * w - noseX);
        const dy = Math.abs(t.y * h - y * h);
        if (!t.gone && dx < size * (t.cloud ? 0.3 : 0.42) && dy < size * (t.cloud ? 0.26 : 0.4)) {
          if (!t.cloud) {
            t.gone = true;
            count++;
            yes();
            setStars(count);
            if (count >= GOAL) return win.current();
          } else if (now > safeUntil) {
            safeUntil = now + 1500;
            count = Math.max(0, count - 1);
            oops();
            setStars(count);
            setBumped(true);
            setTimeout(() => setBumped(false), 900);
          }
        }
        const el = items.current[i]!;
        el.style.transform = `translate(${t.x * w - el.offsetWidth / 2}px, ${t.y * h - el.offsetHeight / 2}px)`;
        el.style.opacity = t.gone ? "0" : "1";
      });
      if (count < GOAL) frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    box.addEventListener("pointermove", point);
    box.addEventListener("pointerdown", point);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", point);
      box.removeEventListener("pointerdown", point);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return (
    <div ref={stage} className="absolute inset-0 touch-none select-none overflow-hidden">
      <Hint done={stars} of={GOAL}>
        {bumped ? "Oops, a sleepy storm cloud!" : "Move up and down to catch the stars."}
      </Hint>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} ref={(el) => void (items.current[i] = el)} className="absolute left-0 top-0 transition-opacity duration-200" style={{ transform: "translate(-300px, 0)" }}>
          {i % 4 === 3 ? (
            <svg viewBox="0 0 160 110" className="w-[clamp(96px,12vw,150px)] drop-shadow-lg" aria-hidden="true">
              <path d="M36 78a26 26 0 0 1 2-52 38 38 0 0 1 72-6 30 30 0 0 1 14 58Z" fill="#8c86b8" stroke="#3a2d5c" strokeWidth="5" />
              <path d="M52 50c5 4 11 4 15 0M92 50c5 4 11 4 15 0" fill="none" stroke="#3a2d5c" strokeWidth="5" strokeLinecap="round" />
              <circle cx="80" cy="62" r="5" fill="#3a2d5c" />
              <path d="M56 84l-6 16M84 84l-6 18M112 84l-6 16" stroke="#cfe0ff" strokeWidth="6" strokeLinecap="round" />
            </svg>
          ) : (
            <Icon id="star" className="w-[clamp(48px,6vw,72px)] drop-shadow-[0_0_16px_#ffe38a]" />
          )}
        </div>
      ))}
      <div ref={dragon} className={`absolute left-0 top-0 w-[min(300px,42vw)] origin-center ${bumped ? "[&>*]:animate-[wobble_.3s_ease-in-out_3]" : ""}`}>
        <Image src={`/images/peek-${hoodie}.webp`} alt="" width={775} height={645} className="absolute left-[2%] top-[-17%] w-[56%]" />
        <Dragon className="relative w-full drop-shadow-[0_16px_18px_#1b1c4466]" />
      </div>
    </div>
  );
}
