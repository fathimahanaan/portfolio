"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSite } from "@/components/site-provider";
import { prefersCalm, wait } from "@/lib/motion";
import { BedroomCode, heartStars, HotChocolate, SoundMixer, StarHint, StudyTimer, useSounds } from "./activities";
import { AnimationToggle } from "@/components/motion";
import Cottage from "./cottage";
import Outside from "./outside";
import { Dragon } from "./dragon";
import { RoomBack, RoomFront, rooms, type RoomId } from "./rooms";
import { skies, type SkyId } from "./skies";
import Weather from "./weather";

const W = 1600;
const H = 900;

/**
 * Fits the 1600 by 900 picture to the screen. On phones it zooms in on the middle.
 * Outside, a tall phone zooms in a little more, so the house fills the screen instead of leaving it empty below.
 */
function useScale(outside: boolean) {
  const [size, setSize] = useState({ scale: 0.8, height: 720, wide: true });
  useEffect(() => {
    const fit = () => {
      const w = document.documentElement.clientWidth;
      const h = window.innerHeight;
      const wide = w >= 900;
      const inside = Math.max(Math.min(w / 780, (h * 0.6) / H), w / W);
      // The whole house is about 560 wide in the picture, so keep at least 640 of it on screen.
      const front = Math.max(inside, Math.min(w / 640, (h - 230) / H));
      const scale = wide ? Math.max(w / W, h / H) : outside ? front : inside;
      setSize({ scale, height: wide ? h : H * scale, wide });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [outside]);
  return size;
}

export default function House() {
  const { outfit, dark, nextMood } = useSite();
  const [place, setPlace] = useState<"outside" | "opening" | RoomId>("outside");
  const { scale, height } = useScale(place === "outside" || place === "opening");
  const [skyId, setSkyId] = useState<SkyId>("snow");
  const [books, setBooks] = useState(0);
  const [stars, setStars] = useState<number[]>([]);
  const [gadgets, setGadgets] = useState<string[]>([]);
  const [sleeping, setSleeping] = useState(false);
  const { volumes, change } = useSounds();
  const heading = useRef<HTMLHeadingElement>(null);

  const sky = skies.find((s) => s.id === skyId)!;
  const inside = place !== "outside" && place !== "opening";
  const room = rooms.find((r) => r.id === place);
  const asleep = place === "bedroom" && sleeping;
  const picture = place === "study" ? "desk" : asleep ? "sleep" : place === "attic" || place === "bedroom" ? "ok" : "peek";
  const hoodie = dark ? "black" : outfit;

  const enter = async () => {
    if (!prefersCalm()) {
      setPlace("opening");
      await wait(1100);
    }
    setPlace("study");
    heading.current?.focus({ preventScroll: true });
  };

  const pill = "min-h-11 whitespace-nowrap rounded-full px-4 text-[15px] font-bold transition-colors hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-[#2a2550]";

  return (
    <main className="min-h-svh bg-[#1b1c44] text-white">
      <div className="relative overflow-hidden" style={{ height }}>
        <div className="absolute left-1/2 top-1/2 origin-center" style={{ width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, transform: `scale(${scale})` }}>
          {!inside && (
            <div className={`absolute inset-0 origin-[47%_78%] transition-transform duration-1000 ease-in ${place === "opening" ? "scale-[5]" : ""}`}>
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" role="img" aria-label={`A small fantasy house in the forest. ${sky.label}.`}>
                <Outside sky={sky} />
                <Cottage snow={skyId === "snow" || skyId === "aurora"} dark={sky.dark} open={place === "opening"} />
              </svg>
              <Weather kind={skyId} width={W} height={H} />
              <button type="button" onClick={enter} aria-label="Open the door and go in" className="absolute left-[684px] top-[590px] h-[190px] w-[132px] rounded-t-full" />
            </div>
          )}

          {inside && (
            <div key={place} className="absolute inset-0 animate-[room-in_.7s_ease-out]">
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true">
                <RoomBack room={place} sky={sky} gadgets={gadgets} asleep={asleep} />
              </svg>

              {/* the weather, only seen through the window */}
              <div
                className="pointer-events-none absolute overflow-hidden"
                style={
                  place === "attic"
                    ? { left: 510, top: 60, width: 580, height: 540, borderRadius: "50%" }
                    : place === "bedroom"
                      ? { left: 570, top: 72, width: 460, height: 310, borderRadius: "170px 170px 0 0" }
                    : place === "kitchen"
                      ? { left: 570, top: 100, width: 460, height: 360, borderRadius: "180px 180px 0 0" }
                      : place === "music"
                        ? { left: 540, top: 112, width: 520, height: 400, borderRadius: "200px 200px 0 0" }
                        : { left: 520, top: 108, width: 560, height: 420, borderRadius: "210px 210px 0 0" }
                }
              >
                <Weather kind={skyId} width={580} height={540} amount={0.45} />
              </div>

              <div className="pointer-events-none absolute inset-0 mix-blend-multiply" style={{ background: sky.shade }} />
              {sky.dark && <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_620px_at_50%_70%,#ffb86a40,transparent)] mix-blend-soft-light" />}

              {place === "attic" && (
                <>
                  <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
                    {heartStars.map(([x, y], i) => {
                      const next = (i + 1) % heartStars.length;
                      if (!stars.includes(i) || !stars.includes(next)) return null;
                      return <line key={i} x1={x} y1={y} x2={heartStars[next][0]} y2={heartStars[next][1]} stroke="#fff3c4" strokeWidth="4" strokeLinecap="round" opacity=".9" />;
                    })}
                  </svg>
                  {heartStars.map(([x, y], i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Star ${i + 1}`}
                      aria-pressed={stars.includes(i)}
                      onClick={() => setStars((s) => (s.includes(i) ? s : [...s, i]))}
                      className="absolute grid size-[86px] -translate-x-1/2 -translate-y-1/2 place-items-center"
                      style={{ left: x, top: y }}
                    >
                      <svg viewBox="-20 -20 40 40" className={`w-11 overflow-visible drop-shadow-[0_0_12px_#fff3c4] ${stars.includes(i) ? "scale-125" : "twinkle"}`}>
                        <path d="M0-18Q2-2 18 0 2 2 0 18-2 2-18 0-2-2 0-18Z" fill={stars.includes(i) ? "#ffe38a" : "#fff"} />
                      </svg>
                    </button>
                  ))}
                </>
              )}

              <button
                type="button"
                onClick={nextMood}
                aria-label="Change her hoodie"
                className="absolute origin-bottom animate-breathe"
                style={place === "study" ? { left: 487, top: 262, width: 626 } : place === "attic" ? { left: 560, top: 470, width: 480 } : place === "bedroom" ? { left: 540, top: 432, width: 520 } : { left: 592, top: 372, width: 430 }}
              >
                <Image
                  key={hoodie + picture}
                  src={`/images/${picture}-${hoodie}.webp`}
                  alt={asleep ? "The girl fast asleep at her laptop. Tap her to change her hoodie" : "The girl in her hoodie. Tap her to change its colour"}
                  width={picture === "desk" ? 1200 : picture === "peek" ? 775 : 836}
                  height={picture === "desk" ? 1042 : picture === "peek" ? 645 : 656}
                  className="w-full drop-shadow-[0_14px_18px_#1b1c4466]"
                />
              </button>

              <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
                <RoomFront room={place} stack={books} />
              </svg>
              {place === "bedroom" && (
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div className={`absolute inset-0 bg-[radial-gradient(620px_460px_at_50%_64%,#20235c22,#0b0d2ebb)] transition-opacity duration-1000 ${asleep ? "" : "opacity-0"}`} />
                  {asleep && (
                    <>
                      {[0, 1, 2].map((i) => (
                        <b key={i} className="zzz absolute font-brush text-white" style={{ left: 985 + i * 26, top: 470 - i * 46, fontSize: 54 + i * 22, animationDelay: `${i * 0.6}s` }}>z</b>
                      ))}
                      <div className="dream absolute left-[612px] top-[110px] w-[376px]">
                        <svg viewBox="0 0 376 290" className="w-full overflow-visible">
                          <path d="M70 210a58 58 0 0 1-10-112 74 74 0 0 1 120-56 76 76 0 0 1 130 40 62 62 0 0 1 0 128Z" fill="#fffaf5" />
                          <circle cx="146" cy="244" r="17" fill="#fffaf5" /><circle cx="172" cy="280" r="9" fill="#fffaf5" />
                        </svg>
                        <Dragon className="absolute left-[27%] top-[17%] w-[45%]" />
                        <b className="absolute left-[74%] top-[34%] text-[34px] text-[#7a5fc7]">{"</>"}</b>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2.5 bg-linear-to-b from-[#14153bcc] to-transparent p-4 pb-12 sm:p-6 sm:pb-16">
          <div className="mr-auto flex flex-col items-start gap-2 sm:flex-row sm:gap-2.5">
            <Link href="/" className="pointer-events-auto inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#14153b99] px-4 sm:px-5 font-bold backdrop-blur-sm hover:bg-[#14153be6]">
              &lsaquo; Leave
            </Link>
            <AnimationToggle className="pointer-events-auto inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#14153b99] px-4 text-[15px] font-bold backdrop-blur-sm hover:bg-[#14153be6] sm:px-5 sm:text-base" />
          </div>
          <h1 ref={heading} tabIndex={-1} className="text-right font-brush text-[clamp(30px,5vw,64px)] leading-none outline-none [text-shadow:0_3px_16px_#14153b]">
            {room ? room.label : "Dream house"}
          </h1>
        </div>

        {place === "outside" && (
          <button
            type="button"
            onClick={enter}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-pulse-soft rounded-2xl bg-[#ffd769] px-7 py-3.5 text-lg font-bold text-[#352b47] shadow-xl max-[899px]:bottom-3 min-[900px]:bottom-24"
          >
            Come in
          </button>
        )}
        {room && (
          <p role="status" className="pointer-events-none absolute hidden max-w-[260px] rounded-[18px] rounded-bl-[4px] bg-white px-4 py-2.5 text-[15px] font-bold text-[#352b47] shadow-xl min-[900px]:left-[63%] min-[900px]:top-[20%] min-[900px]:block">
            {asleep ? "Zzz... dreaming of dragons and code." : room.says}
          </p>
        )}
      </div>

      <div className="flex flex-col items-center gap-4 px-3 py-5 min-[900px]:pointer-events-none min-[900px]:fixed min-[900px]:inset-x-0 min-[900px]:bottom-0 min-[900px]:p-6">
        {room && (
          <section className="grid w-full max-w-[380px] gap-3.5 rounded-3xl bg-[#1f1f4ae0] p-5 shadow-2xl backdrop-blur-md min-[900px]:pointer-events-auto min-[900px]:absolute min-[900px]:bottom-40 min-[1180px]:bottom-24 min-[900px]:left-6 min-[900px]:w-[320px]">
            {place === "study" && <StudyTimer books={books} onFinish={() => setBooks((b) => b + 1)} />}
            {place === "bedroom" && (
              <BedroomCode gadgets={gadgets} asleep={asleep} onSleep={setSleeping} onRun={(id) => setGadgets((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]))} />
            )}
            {place === "kitchen" && <HotChocolate />}
            {place === "music" && <SoundMixer volumes={volumes} onChange={change} />}
            {place === "attic" && <StarHint found={stars.length} onReset={() => setStars([])} />}
          </section>
        )}
        <div className="flex w-full flex-wrap justify-center gap-3 min-[900px]:pointer-events-auto">
          {inside && (
            <nav aria-label="Rooms" className="flex flex-wrap justify-center gap-1 rounded-3xl bg-[#1f1f4ae0] p-1.5 backdrop-blur-md">
              {rooms.map((r) => (
                <button key={r.id} type="button" aria-pressed={place === r.id} onClick={() => setPlace(r.id)} className={pill}>
                  {r.label}
                </button>
              ))}
              <button type="button" onClick={() => setPlace("outside")} className={pill}>
                Go outside
              </button>
            </nav>
          )}
          <div role="group" aria-label="Weather" className="flex flex-wrap justify-center gap-1 rounded-3xl bg-[#1f1f4ae0] p-1.5 backdrop-blur-md">
            {skies.map((s) => (
              <button key={s.id} type="button" aria-pressed={skyId === s.id} onClick={() => setSkyId(s.id)} className={pill}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
