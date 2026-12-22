"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSite } from "@/components/site-provider";
import { LampArt } from "@/components/ui/drawings";
import { moods } from "@/data/moods";
import { site } from "@/data/site";
import { burst } from "@/lib/motion";
import { useGame } from "./game";
import World from "./world";

const nav = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Play", "#play"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Hero() {
  const { mood, outfit, bubble, setMood, nextMood, toggleLights, say } = useSite();
  const game = useGame();
  const girl = useRef<HTMLButtonElement>(null);

  // A little secret, whispered once.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!document.documentElement.hasAttribute("data-playing")) say("Don't touch that lamp!");
    }, 5000);
    return () => clearTimeout(timer);
  }, [say]);

  return (
    <header className="scene hero-scene gutter relative grid overflow-hidden bg-linear-150 from-m1 via-m2 to-m4 text-ink lg:min-h-[min(660px,94svh)] lg:grid-cols-[minmax(0,1fr)_540px]">
      <World mood={mood} />

      <nav className="absolute left-(--gutter) top-4 z-[4] flex gap-x-3 text-sm sm:gap-x-6 sm:text-base">
        {nav.map(([label, href]) => (
          <a key={href} href={href} className="inline-flex min-h-11 items-center font-medium underline underline-offset-5 hover:text-rose">
            {label}
          </a>
        ))}
        <Link href="/house" className="hidden min-h-11 items-center font-medium underline underline-offset-5 hover:text-rose min-[1100px]:inline-flex">
          House
        </Link>
      </nav>

      <div className="relative z-[2] self-center pt-28 lg:pb-12">
        <h1
          aria-label={site.name}
          className="brush-tilt ml-1 whitespace-nowrap font-brush text-[clamp(100px,29vw,150px)] leading-[0.8] text-accent transition-colors duration-500 [-webkit-text-stroke:3px_var(--accent)] lg:text-[clamp(110px,13vw,166px)]"
        >
          {[...site.name].map((letter, i) => (
            <span key={i} aria-hidden="true" className="inline-block animate-wave" style={{ animationDelay: `${i * 0.16}s` }}>
              {letter}
            </span>
          ))}
        </h1>
        <p className="brush-tilt mb-8 ml-3.5 mt-2 whitespace-nowrap font-brush text-[clamp(33px,10vw,54px)] leading-none text-c3 [-webkit-text-stroke:1px_var(--c3)] [word-spacing:-0.1em] lg:ml-10 lg:text-[clamp(38px,5vw,56px)]">
          {site.title}
        </p>
        <p className="max-w-[44ch] text-[17px]">{site.intro}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-5">
          <button
            type="button"
            onClick={(e) => {
              burst(e.currentTarget, 26);
              game.start();
            }}
            className="inline-flex min-h-[62px] animate-pulse-soft items-center gap-3.5 rounded-2xl border-4 border-[#352b47] bg-[#ffd769] px-8 text-[22px] font-bold text-[#352b47] shadow-[0_8px_0_#352b47,0_20px_26px_#2a1f4a45] hover:bg-[#ffe08a] active:translate-y-1.5 active:shadow-[0_2px_0_#352b47] in-data-[mood=wine]:border-white in-data-[mood=wine]:bg-linear-to-b in-data-[mood=wine]:from-[#ff4a6f] in-data-[mood=wine]:to-[#e0164a] in-data-[mood=wine]:text-white in-data-[mood=wine]:shadow-[0_8px_0_#23040f,0_0_34px_#ff2e6399]"
          >
            <span aria-hidden="true" className="border-y-10 border-l-16 border-y-transparent border-l-current" />
            {game.playing ? "Start again" : "Start now"}
          </button>
          <a href="#projects" className="inline-flex min-h-11 items-center underline underline-offset-5 hover:text-rose">
            Skip to my projects
          </a>
        </div>

        <div role="group" aria-label="Change her hoodie and the page colour" className="mt-5">
          <b className="block font-medium">Pick her hoodie</b>
          <div className="-ml-2 flex flex-wrap">
            {moods.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-label={m.label}
                aria-pressed={mood === m.id}
                onClick={() => {
                  setMood(m.id);
                  burst(girl.current, 16);
                }}
                className="group grid h-11 w-[38px] place-items-center sm:w-[42px]"
              >
                <span
                  className="size-[30px] rounded-full border-3 border-white transition-transform duration-300 ease-spring group-hover:scale-130 group-aria-pressed:scale-130"
                  style={{ background: m.swatch }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleLights}
        className="absolute right-3.5 top-0 z-[5] w-[70px] origin-top animate-sway lg:right-[calc(var(--gutter)+425px)] lg:w-[92px]"
      >
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[52%] -z-10 aspect-square w-[230%] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,#ffe9a8cc,#ffdf8a55_40%,transparent)] mix-blend-soft-light" />
        <LampArt className="w-full animate-glow overflow-visible drop-shadow-[0_10px_10px_#2a1f4a40] [&_.cone]:opacity-0" />
        <span className="-ml-1 mt-1.5 block w-[78px] animate-sign rounded-md border-2 border-[#23040f] bg-[#ffd257] px-0.5 py-1.5 text-[12.5px] font-bold leading-tight text-[#23040f] lg:w-[104px] lg:text-sm">
          Don&apos;t switch off!
        </span>
      </button>

      <div
        role="status"
        className={`pointer-events-none absolute bottom-[min(230px,56vw)] left-2 z-[5] max-w-[150px] origin-bottom-left rounded-[18px] rounded-bl-[4px] bg-card px-4 py-2.5 text-[15px] font-bold text-ink shadow-xl transition duration-300 ease-spring lg:bottom-[455px] lg:left-auto lg:right-[calc(var(--gutter)-70px)] lg:max-w-[230px] ${
          bubble ? "scale-100 opacity-100" : "scale-40 opacity-0"
        }`}
      >
        {bubble}
      </div>

      <button
        ref={girl}
        type="button"
        onClick={(e) => {
          nextMood();
          burst(e.currentTarget, 22);
        }}
        className="relative z-[2] mx-auto -mb-1.5 mt-3.5 w-[min(440px,100%)] self-end active:scale-97 lg:mx-0 lg:mt-0 lg:w-[calc(100%+40px)]"
      >
        <span key={outfit} className="block origin-bottom animate-flip">
          <Image
            src={`/images/girl-${outfit}.webp`}
            alt="Anime girl in a hoodie working on a laptop, with a coffee, books and a moon. Tap her to change her hoodie"
            width={1200}
            height={1042}
            priority
            className="w-full origin-bottom animate-breathe drop-shadow-[0_18px_22px_#2a1f4a4d]"
          />
        </span>
      </button>
    </header>
  );
}
