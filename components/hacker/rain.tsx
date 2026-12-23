"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/motion";

const letters = "01<>/=+*#$%&;:ABCDEF789";
const column = 22;

/** Green code falling behind the page. */
export default function Rain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const step = useRef<() => void>(undefined);
  const run = useMotion(canvas);

  // Sizes the canvas and draws a still picture of the rain.
  useEffect(() => {
    const el = canvas.current;
    const pen = el?.getContext("2d");
    if (!el || !pen) return;
    let drops: { y: number; speed: number }[] = [];
    let width = 0;

    const draw = () => {
      const h = el.clientHeight;
      pen.fillStyle = "rgba(5,10,7,.09)";
      pen.fillRect(0, 0, el.clientWidth, h);
      pen.font = "16px monospace";
      drops.forEach((drop, i) => {
        pen.fillStyle = i % 5 ? "#2ee87a" : "#a8ffca";
        pen.fillText(letters[Math.floor(Math.random() * letters.length)], i * column, drop.y);
        drop.y += drop.speed * 7;
        if (drop.y > h + 40) drop.y = -20;
      });
    };

    const resize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      const ratio = Math.min(2, window.devicePixelRatio);
      const box = el.getBoundingClientRect();
      el.width = box.width * ratio;
      el.height = box.height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      drops = Array.from({ length: Math.ceil(box.width / column) }, () => ({ y: Math.random() * box.height, speed: 1 + Math.random() * 2.5 }));
      for (let i = 0; i < 60; i++) draw();
    };

    resize();
    step.current = draw;
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // The falling code, only while animations run and the rain is on screen.
  useEffect(() => {
    if (!run) return;
    const timer = setInterval(() => step.current?.(), 60);
    return () => clearInterval(timer);
  }, [run]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-50 [mask-image:linear-gradient(90deg,#0004,#0003_45%,#000)]"
    />
  );
}
