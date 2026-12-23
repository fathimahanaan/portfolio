"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/motion";
import type { SkyId } from "./skies";

type Bit = { x: number; y: number; z: number; sway: number };

/** Snow, rain, sunny dust or floating lights, drawn on a canvas. */
export default function Weather({ kind, width, height, amount = 1 }: { kind: SkyId; width: number; height: number; amount?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<(time: number, step: number) => void>(undefined);
  const run = useMotion(canvas);

  // Places the bits and draws one still frame. Nothing else runs until animations start.
  useEffect(() => {
    const pen = canvas.current?.getContext("2d");
    if (!pen) return;
    const count = Math.round({ snow: 170, rain: 210, day: 34, aurora: 46 }[kind] * amount);
    const bits: Bit[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.3 + Math.random() * 0.7,
      sway: Math.random() * 6.28,
    }));

    const paint = (time: number, step: number) => {
      pen.clearRect(0, 0, width, height);
      for (const bit of bits) {
        if (kind === "rain") {
          bit.y += 620 * bit.z * step;
          bit.x -= 70 * bit.z * step;
          pen.strokeStyle = `rgba(214,230,250,${0.16 + bit.z * 0.3})`;
          pen.lineWidth = 0.8 + bit.z;
          pen.beginPath();
          pen.moveTo(bit.x, bit.y);
          pen.lineTo(bit.x + 3 * bit.z, bit.y - 26 * bit.z);
          pen.stroke();
        } else if (kind === "snow") {
          bit.y += 52 * bit.z * step;
          bit.x += Math.sin(time / 1400 + bit.sway) * 18 * step;
          const r = 1 + bit.z * 3.4;
          const soft = pen.createRadialGradient(bit.x, bit.y, 0, bit.x, bit.y, r);
          soft.addColorStop(0, `rgba(255,255,255,${0.55 + bit.z * 0.45})`);
          soft.addColorStop(1, "rgba(255,255,255,0)");
          pen.fillStyle = soft;
          pen.fillRect(bit.x - r, bit.y - r, r * 2, r * 2);
        } else {
          bit.y -= 9 * bit.z * step;
          bit.x += Math.sin(time / 1900 + bit.sway) * 10 * step;
          const glow = 0.35 + 0.65 * Math.abs(Math.sin(time / 900 + bit.sway * 3));
          const r = (kind === "aurora" ? 9 : 4) * bit.z;
          const soft = pen.createRadialGradient(bit.x, bit.y, 0, bit.x, bit.y, r);
          soft.addColorStop(0, kind === "aurora" ? `rgba(255,236,170,${glow})` : `rgba(255,255,240,${glow * 0.8})`);
          soft.addColorStop(1, "rgba(255,230,160,0)");
          pen.fillStyle = soft;
          pen.fillRect(bit.x - r, bit.y - r, r * 2, r * 2);
        }
        if (bit.y > height + 30) bit.y = -10;
        if (bit.y < -20) bit.y = height + 10;
        if (bit.x < -20) bit.x = width + 10;
        if (bit.x > width + 20) bit.x = -10;
      }
    };

    paint(0, 0);
    draw.current = paint;
  }, [kind, width, height, amount]);

  // The moving weather, only while animations run and the canvas is on screen.
  useEffect(() => {
    if (!run) return;
    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      draw.current?.(now, Math.min(0.05, (now - last) / 1000));
      last = now;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [run]);

  return <canvas ref={canvas} width={width} height={height} aria-hidden="true" className="pointer-events-none absolute left-0 top-0" />;
}
