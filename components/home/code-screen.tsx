"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion";

/** One piece of code: [text, colour]. k keyword, s string, p property, f function, c comment. */
type Piece = [string, "k" | "s" | "p" | "f" | "c" | ""];

// Little snippets she "types". Each one is five lines, so the window never changes size.
const snippets: Piece[][][] = [
  [
    [["const ", "k"], ["me", ""], [" = {", ""]],
    [["  role", "p"], [": ", ""], ['"engineer"', "s"], [",", ""]],
    [["  hotChocolate", "p"], [": ", ""], ["true", "k"], [",", ""]],
    [["};", ""]],
    [["build", "f"], ["(me);", ""]],
  ],
  [
    [["function ", "k"], ["dream", "f"], ["() {", ""]],
    [["  const ", "k"], ["app", ""], [" = ", ""], ["code", "f"], ["();", ""]],
    [["  return ", "k"], ['"ship it"', "s"], [";", ""]],
    [["}", ""]],
    [["// it works!", "c"]],
  ],
  [
    [["while ", "k"], ["(awake) {", ""]],
    [["  code", "f"], ["();", ""]],
    [["  sip", "f"], ["(", ""], ['"hot chocolate"', "s"], [");", ""]],
    [["}", ""]],
    [["// one more bug", "c"]],
  ],
];

const colour = { k: "text-c3", s: "text-c1", p: "text-c2", f: "text-c4", c: "text-soft italic", "": "" };
// Every line ends with one extra step, which gives a small pause before the next line.
const length = (snippet: Piece[][]) => snippet.reduce((n, line) => n + line.reduce((m, [text]) => m + text.length, 0) + 1, 0);

/** A tiny code editor beside her laptop. It types while animations are on, and shows a finished snippet when they are off. */
export default function CodeScreen() {
  const box = useRef<HTMLSpanElement>(null);
  const run = useMotion(box);
  const [snip, setSnip] = useState(0);
  const [shown, setShown] = useState(Infinity);

  useEffect(() => {
    if (!run) return;
    let current = snip;
    let count = 0;
    let timer: ReturnType<typeof setTimeout>;
    setShown(0);
    const step = () => {
      count += 1;
      setShown(count);
      if (count >= length(snippets[current])) {
        // Finished: rest a moment, then start the next snippet.
        timer = setTimeout(() => {
          current = (current + 1) % snippets.length;
          count = 0;
          setSnip(current);
          setShown(0);
          timer = setTimeout(step, 400);
        }, 2200);
        return;
      }
      timer = setTimeout(step, 45 + Math.random() * 70);
    };
    timer = setTimeout(step, 600);
    return () => {
      clearTimeout(timer);
      // Stopped: show the whole snippet, never half a line.
      setShown(Infinity);
    };
    // snip is read once at the start; the loop moves it on by itself.
  }, [run]);

  let left = shown;
  let cursorPlaced = false;
  const lines = snippets[snip].map((line, i) => {
    const pieces = line.map(([text, kind], j) => {
      const part = text.slice(0, Math.max(0, left));
      left -= text.length;
      return part ? <span key={j} className={colour[kind]}>{part}</span> : null;
    });
    left -= 1;
    // The cursor sits at the end of the line being typed, or after the last line once it is done.
    const cursorHere = !cursorPlaced && (left < 0 || i === snippets[snip].length - 1);
    if (cursorHere) cursorPlaced = true;
    return (
      <span key={i} className="block min-h-[1.5em] whitespace-pre">
        {pieces}
        {cursorHere && <span className="ml-px inline-block h-[1.05em] w-[0.5em] animate-blink bg-c3 align-[-0.15em]" />}
      </span>
    );
  });

  return (
    <span
      ref={box}
      aria-hidden="true"
      className="code-screen pointer-events-none absolute left-[-5%] top-[-13%] z-[1] block w-[47%] animate-bob text-left lg:left-[3%] lg:top-[19%] lg:w-[36%]"
    >
      <span className="block overflow-hidden rounded-[12px] border-[3px] border-white bg-card/92 shadow-[0_10px_24px_#2a1f4a33] backdrop-blur-sm">
        <span className="flex items-center gap-[0.4em] bg-m1 px-[0.7em] py-[0.45em] text-[2.3cqw] font-bold text-ink lg:text-[1.95cqw]">
          <i className="size-[0.75em] rounded-full bg-[#f3a9c2]" />
          <i className="size-[0.75em] rounded-full bg-[#ffd769]" />
          <i className="size-[0.75em] rounded-full bg-[#8fd4ae]" />
          <span className="ml-[0.3em] opacity-75">hanaan.tsx</span>
        </span>
        <span className="block px-[0.8em] py-[0.6em] font-mono text-[2.75cqw] leading-[1.5] text-ink lg:text-[2.25cqw]">{lines}</span>
      </span>
      {/* the little tail that points at her laptop */}
      <span className="absolute -bottom-[7px] right-[22%] block size-[14px] rotate-45 border-b-[3px] border-r-[3px] border-white bg-card" />
    </span>
  );
}
