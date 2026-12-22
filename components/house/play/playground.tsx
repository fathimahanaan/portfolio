"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSite } from "@/components/site-provider";
import { hooray, setMuted } from "@/lib/chimes";
import { Dragon, Icon, ink, MagicSky, type IconId } from "./art";
import Circuit from "./circuit";
import Code from "./code";
import Crystals from "./crystals";
import Egg from "./egg";
import Flight from "./flight";
import Pairs from "./pairs";
import Potions from "./potions";
import Seek from "./seek";

const games = [
  { id: "code", name: "Code the dragon", about: "Write code and fix bugs", icon: "code", gem: "#7fe0b0", Game: Code },
  { id: "circuit", name: "Power the castle", about: "Connect the wires", icon: "circuit", gem: "#ffb347", Game: Circuit },
  { id: "flight", name: "Dragon flight", about: "Fly and catch stars", icon: "star", gem: "#ffd769", Game: Flight },
  { id: "potions", name: "Magic potions", about: "Mix the colours", icon: "potion", gem: "#b99af0", Game: Potions },
  { id: "egg", name: "Dragon egg", about: "Hatch a baby dragon", icon: "egg", gem: "#7fd6a4", Game: Egg },
  { id: "pairs", name: "Magic cards", about: "Find the pairs", icon: "wand", gem: "#ff9fc0", Game: Pairs },
  { id: "crystals", name: "Singing crystals", about: "Copy the tune", icon: "crystal", gem: "#8fb6f5", Game: Crystals },
  { id: "seek", name: "Hide and seek", about: "Find forest friends", icon: "spirit", gem: "#ff9a6b", Game: Seek },
] as const;

const round = "inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#14153ba6] px-4 sm:px-5 font-bold text-white backdrop-blur-sm hover:bg-[#14153be6]";
const yellow = "min-h-[52px] rounded-2xl bg-[#ffd769] px-6 text-lg font-bold text-[#352b47] shadow-lg transition-transform hover:-translate-y-0.5";

/** A floating island with a picture on it. */
function Island({ icon, colour }: { icon: IconId; colour: string }) {
  return (
    <span className="relative block">
      <svg viewBox="0 0 240 150" className="w-full overflow-visible drop-shadow-[0_18px_16px_#1b1c4455]" aria-hidden="true">
        <path d="M22 52c14 46 44 58 62 88 12 12 26 2 34-12 10 18 26 14 34-4 14-28 52-34 66-72Z" fill="#9b7bb8" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
        <path d="M58 76l22 34M118 84v30M176 74l-18 26" stroke="#c9afe0" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="120" cy="50" rx="106" ry="30" fill="#7cc98f" stroke={ink} strokeWidth="5" />
        <ellipse cx="112" cy="44" rx="78" ry="17" fill="#a8e0ac" />
      </svg>
      <Icon id={icon} colour={icon === "spirit" ? "#fff6dc" : colour} className="absolute left-[29%] top-[-34%] w-[42%] drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-6" />
    </span>
  );
}

function Chest({ won }: { won: string[] }) {
  const all = won.length === games.length;
  return (
    <section aria-label="Treasure chest" className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-3xl bg-[#1f1f4acc] px-6 py-4 text-white backdrop-blur-md">
      <svg viewBox="0 0 150 120" className="w-24 overflow-visible" aria-hidden="true">
        {all && <circle cx="75" cy="50" r="60" fill="#ffe38a" opacity=".5" className="beat origin-center" />}
        <path d="M18 58V38a28 28 0 0 1 28-28h58a28 28 0 0 1 28 28v20Z" fill="#c98f5c" stroke={ink} strokeWidth="6" className="origin-[20px_58px] transition-transform duration-1000" style={{ transform: all ? "rotate(-32deg)" : "none" }} />
        {all && <path d="M28 62 40 34l16 16 18-28 20 28 16-16 12 28Z" fill="#ffd769" stroke={ink} strokeWidth="5" strokeLinejoin="round" />}
        <path d="M14 58h122v52H14Z" fill="#b97648" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M36 60v48M114 60v48" stroke="#ffd769" strokeWidth="9" />
        <path d="M62 52h26v28H62Z" fill="#ffd769" stroke={ink} strokeWidth="5" /><circle cx="75" cy="66" r="5" fill={ink} />
      </svg>
      <div>
        <p role="status" className="text-lg font-bold">
          {all ? "The chest is open! The crown is yours." : won.length ? `${won.length} of ${games.length} gems. Win them all to open the chest.` : "Win a gem in every game to open the chest."}
        </p>
        <div className="mt-2 flex gap-2" aria-hidden="true">
          {games.map((g) => (
            <svg key={g.id} viewBox="0 0 40 36" className="w-8 overflow-visible">
              <path d="M9 3h22l7 10-18 20L2 13Z" fill={won.includes(g.id) ? g.gem : "#ffffff22"} stroke={won.includes(g.id) ? "#fff" : "#ffffff88"} strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Playground() {
  const { outfit, dark } = useSite();
  const hoodie = dark ? "black" : outfit;
  const [playing, setPlaying] = useState<number | null>(null);
  const [round_, setRound] = useState(0);
  const [won, setWon] = useState<string[]>([]);
  const [party, setParty] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (party) card.current?.focus();
  }, [party]);

  const open = (index: number | null) => {
    setPlaying(index);
    setRound((r) => r + 1);
    setParty(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  };
  const win = () => {
    hooray();
    setParty(true);
    const id = games[playing!].id;
    setWon((w) => (w.includes(id) ? w : [...w, id]));
  };

  const game = playing === null ? null : games[playing];
  const next = playing === null ? 0 : (playing + 1) % games.length;
  const all = won.length === games.length;

  return (
    <main className={`relative flex flex-col overflow-hidden ${game ? "h-svh min-h-[560px]" : "min-h-svh"}`}>
      <MagicSky />
      <header className="relative z-20 flex items-center justify-between gap-3 p-4 sm:px-6">
        {game ? (
          <button type="button" onClick={() => open(null)} className={round}>&lsaquo; Games</button>
        ) : (
          <Link href="/house" className={round}>&lsaquo; Dream house</Link>
        )}
        <h1 ref={heading} tabIndex={-1} className={`text-center font-brush leading-none text-white outline-none [text-shadow:0_3px_16px_#14153b] ${game ? "text-[clamp(28px,4.6vw,56px)]" : "sr-only"}`}>
          {game ? game.name : "Magic playground"}
        </h1>
        <button
          type="button"
          aria-pressed={!quiet}
          onClick={() => {
            setMuted(!quiet);
            setQuiet(!quiet);
          }}
          className={round}
        >
          <span className="max-sm:sr-only">{quiet ? "Sound off" : "Sound on"}</span>
          <svg viewBox="0 0 24 24" className="w-6 sm:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" />{quiet ? <path d="m17 9 5 6M22 9l-5 6" /> : <path d="M17 9q2 3 0 6M20 6q4 6 0 12" />}</svg>
        </button>
      </header>

      {!game && (
        <div className="relative flex flex-1 flex-col justify-center gap-8 px-4 pb-8 sm:px-8">
          <div className="mx-auto flex flex-wrap-reverse items-center justify-center gap-x-10 gap-y-2 text-center text-white">
            <div className="max-w-[460px]">
              <p aria-hidden="true" className="font-brush text-[clamp(52px,7vw,92px)] leading-[.95] [text-shadow:0_4px_18px_#14153b]">Magic playground</p>
              <p className="mt-3 text-lg font-bold [text-shadow:0_2px_10px_#14153b]">Pick an island to play.</p>
            </div>
            <div className="relative mt-10 w-[min(250px,52vw)] animate-breathe">
              <Image src={`/images/peek-${hoodie}.webp`} alt="The girl in her hoodie, riding a baby dragon" width={775} height={645} priority className="absolute left-[2%] top-[-17%] w-[56%]" />
              {all && <Icon id="crown" className="absolute left-[17%] top-[-34%] w-[24%] -rotate-6" />}
              <Dragon className="relative w-full drop-shadow-[0_16px_18px_#1b1c4466]" />
            </div>
          </div>
          <ul className="mx-auto grid w-full max-w-[1120px] grid-cols-2 gap-x-5 gap-y-14 pt-8 min-[761px]:grid-cols-4 min-[761px]:gap-x-9">
            {games.map((g, i) => (
              <li key={g.id}>
                <button type="button" onClick={() => open(i)} className="group block w-full text-center">
                  <span className="mx-auto block max-w-[220px] animate-breathe" style={{ animationDelay: `${-i * 0.8}s` }}><Island icon={g.icon} colour={g.gem} /></span>
                  <span className="mt-1 inline-block rounded-2xl bg-[#fffaf2] px-4 py-2 leading-tight text-[#352b47] shadow-lg transition-colors group-hover:bg-[#ffd769]">
                    <b className="block text-[17px] sm:text-lg">{g.name}</b>
                    <span className="text-[14px] sm:text-[15px]">{won.includes(g.id) ? "Gem won!" : g.about}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Chest won={won} />
        </div>
      )}

      {game && (
        <div className="relative min-h-0 flex-1" inert={party}>
          <game.Game key={round_} onWin={win} hoodie={hoodie} />
        </div>
      )}

      {party && game && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-[#1b1c4499] p-4">
          {Array.from({ length: 26 }, (_, i) => (
            <i key={i} aria-hidden="true" className="party absolute top-0 h-4 w-2.5 rounded-sm" style={{ left: `${(i * 41) % 100}%`, background: games[i % 8].gem, animationDelay: `${(i % 9) * 0.22}s` }} />
          ))}
          <div ref={card} tabIndex={-1} role="dialog" aria-label="You won" className="relative grid w-full max-w-[420px] animate-[room-in_.4s_ease-out] justify-items-center gap-3 rounded-[32px] bg-[#fffaf2] p-7 text-center text-[#352b47] shadow-2xl outline-none">
            <div className="flex items-end justify-center">
              <Image src={`/images/ok-${hoodie}.webp`} alt="" width={836} height={656} className="w-48" />
              <svg viewBox="0 0 40 36" className="beat mb-6 w-16 overflow-visible" aria-hidden="true"><path d="M9 3h22l7 10-18 20L2 13Z" fill={game.gem} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" /><path d="M2 13h36M9 3l7 10 4 20 4-20 7-10" fill="none" stroke={ink} strokeWidth="1.5" opacity=".4" /></svg>
            </div>
            <h2 className="font-brush text-6xl leading-none text-[#7a5fc7]">You did it!</h2>
            <p className="text-lg font-bold">{all ? "You won every gem! Go and open the chest." : "You won a magic gem."}</p>
            <div className="mt-1 flex flex-wrap justify-center gap-3">
              <button type="button" className={yellow} onClick={() => open(all ? null : next)}>{all ? "Open the chest" : "Next game"}</button>
              <button type="button" className="min-h-[52px] rounded-2xl border-3 border-[#352b47] px-5 text-lg font-bold hover:bg-[#f1e8ff]" onClick={() => open(playing)}>Play again</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
