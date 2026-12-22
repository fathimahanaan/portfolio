"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useSite } from "@/components/site-provider";
import { StarArt } from "@/components/ui/drawings";
import { burst, prefersCalm } from "@/lib/motion";

const levels = [
  { section: "about", name: "About me", hint: "Find the star hiding in my story" },
  { section: "projects", name: "Projects", hint: "Spot the star next to a tasty project" },
  { section: "search", name: "Full stack", hint: "Press Send a request and follow it" },
  { section: "play", name: "Debugging", hint: "Catch all eight bugs" },
  { section: "skills", name: "Skill box", hint: "Open the gift box" },
  { section: "contact", name: "The end", hint: "Grab the last star" },
];

type Game = { playing: boolean; level: number; start: () => void; finish: (level: number) => void };
const GameContext = createContext<Game | null>(null);

export function useGame() {
  const game = useContext(GameContext);
  if (!game) throw new Error("useGame must be used inside GameProvider");
  return game;
}

const goTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: prefersCalm() ? "auto" : "smooth" });

export function GameProvider({ children }: { children: React.ReactNode }) {
  const { outfit } = useSite();
  const [playing, setPlaying] = useState(false);
  const [level, setLevel] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const start = useCallback(() => {
    setLevel(0);
    setPlaying(true);
    goTo(levels[0].section);
  }, []);

  const finish = useCallback(
    (done: number) => setLevel((now) => (playing && done === now ? now + 1 : now)),
    [playing],
  );

  useEffect(() => {
    if (!playing || level < levels.length) return;
    const timer = setTimeout(() => dialog.current?.showModal(), 900);
    return () => clearTimeout(timer);
  }, [playing, level]);

  // Other parts of the page (like the chat button) make room while the game is on.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-playing", playing);
    return () => document.documentElement.removeAttribute("data-playing");
  }, [playing]);

  const value = useMemo(() => ({ playing, level, start, finish }), [playing, level, start, finish]);
  const current = levels[Math.min(level, levels.length - 1)];
  const button = "min-h-11 rounded-xl bg-[#ffd769] px-4 text-[15px] font-bold text-[#352b47]";

  return (
    <GameContext value={value}>
      <div className={playing ? "pb-28" : undefined}>{children}</div>

      {playing && (
        <div
          role="region"
          aria-label="Game"
          className="fixed bottom-3.5 left-1/2 z-30 grid w-[min(760px,calc(100vw-24px))] -translate-x-1/2 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-1 rounded-[18px] border-3 border-[#ffd769] bg-[#352b47] px-3.5 py-2.5 text-white shadow-2xl sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]"
        >
          <Image src={`/images/girl-${outfit}.webp`} alt="" width={58} height={50} className="hidden sm:block" />
          <div aria-live="polite">
            <b className="block text-sm text-[#ffd769]">
              Level {Math.min(level + 1, 6)} of 6: {current.name} ({level * 100} points)
            </b>
            <span className="text-[15px] leading-snug">{current.hint}</span>
          </div>
          <button type="button" className={button} onClick={() => goTo(current.section)}>
            Take me there
          </button>
          <button type="button" aria-label="Leave the game" className="size-11 text-xl font-bold" onClick={() => setPlaying(false)}>
            &times;
          </button>
          <div className="col-span-full h-3 overflow-hidden rounded-md bg-white/15">
            <div
              className="h-full rounded-md bg-linear-to-r from-[#f7a8c4] via-[#93b7f5] to-[#8fd4ae] transition-[width] duration-700"
              style={{ width: `${(level / 6) * 100}%` }}
            />
          </div>
        </div>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="won"
        onClose={() => setPlaying((p) => (level >= levels.length ? false : p))}
        className="m-auto w-[min(460px,calc(100vw-32px))] rounded-[28px] border-4 border-[#ffd769] bg-[#352b47] px-7 py-8 text-center text-white backdrop:bg-[#1d1f21b0]"
      >
        <h2 id="won" className="-rotate-4 font-brush text-[76px] leading-none text-[#f7b0c9]">
          You did it!
        </h2>
        <div className="my-3 flex justify-center gap-1">
          {levels.map((l) => (
            <StarArt key={l.section} className="w-9" />
          ))}
        </div>
        <Image src={`/images/girl-${outfit}.webp`} alt="" width={230} height={200} className="mx-auto" />
        <p className="mx-auto my-4">
          <b>600 points and six stars.</b>
          <br />
          You know all about me now. Thank you for playing.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className={button}
            onClick={() => {
              dialog.current?.close();
              setPlaying(false);
              goTo("contact");
            }}
          >
            Contact me
          </button>
          <button
            type="button"
            className="min-h-11 rounded-xl bg-white px-4 text-[15px] font-bold text-[#352b47]"
            onClick={() => {
              setLevel(0);
              dialog.current?.close();
              start();
            }}
          >
            Play again
          </button>
        </div>
      </dialog>
    </GameContext>
  );
}

/** A hidden star. It only shows when the game reaches its level. */
export function Star({ level, className }: { level: number; className: string }) {
  const game = useGame();
  if (!game.playing || game.level !== level) return null;
  return (
    <button
      type="button"
      aria-label="Collect the star"
      className={`absolute z-[4] size-16 animate-hop p-1 ${className}`}
      onClick={(e) => {
        burst(e.currentTarget, 20);
        game.finish(level);
      }}
    >
      <StarArt className="w-full" />
    </button>
  );
}
