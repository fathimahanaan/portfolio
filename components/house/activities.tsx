"use client";

import { useEffect, useRef, useState } from "react";
import { CosySounds, type SoundId } from "@/lib/sounds";

const title = "text-xl font-bold leading-tight";
const solid = "min-h-11 rounded-xl bg-[#ffd769] px-5 font-bold text-[#352b47] transition-transform hover:-translate-y-0.5";
const soft = "min-h-11 rounded-xl border-2 border-white/45 px-4 font-bold text-white hover:bg-white/15";

/** Study: a focus timer. Each finished session adds a book to the pile in the room. */
export function StudyTimer({ books, onFinish }: { books: number; onFinish: () => void }) {
  const [minutes, setMinutes] = useState(25);
  const [left, setLeft] = useState(25 * 60);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const finish = useRef(onFinish);
  useEffect(() => {
    finish.current = onFinish;
  });

  useEffect(() => {
    if (!endsAt) return;
    const timer = setInterval(() => {
      const now = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setLeft(now);
      if (now === 0) {
        setEndsAt(null);
        finish.current();
      }
    }, 250);
    return () => clearInterval(timer);
  }, [endsAt]);

  const choose = (m: number) => {
    setMinutes(m);
    setLeft(m * 60);
    setEndsAt(null);
  };
  const start = () => {
    const seconds = left || minutes * 60;
    setLeft(seconds);
    setEndsAt(Date.now() + seconds * 1000);
  };

  return (
    <>
      <h2 className={title}>Study with me</h2>
      <input aria-label="What are you studying?" placeholder="What are you studying?" maxLength={60} className="min-h-11 w-full rounded-xl border-2 border-white/30 bg-white/10 px-3 placeholder:text-white/70" />
      <div role="timer" className="text-center text-6xl font-bold tabular-nums tracking-tight">
        {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}
      </div>
      <div className="flex justify-center gap-2" role="group" aria-label="Minutes">
        {[15, 25, 45].map((m) => (
          <button key={m} type="button" aria-pressed={minutes === m} onClick={() => choose(m)} className="min-h-11 rounded-xl px-3 font-bold aria-pressed:bg-white aria-pressed:text-[#352b47]">
            {m} min
          </button>
        ))}
      </div>
      <div className="flex justify-center gap-2">
        <button type="button" className={solid} onClick={endsAt ? () => setEndsAt(null) : start}>
          {endsAt ? "Pause" : left === 0 ? "Go again" : left < minutes * 60 ? "Carry on" : "Start"}
        </button>
        <button type="button" className={soft} onClick={() => choose(minutes)}>
          Reset
        </button>
      </div>
      <p aria-live="polite" className="text-center text-[15px]">
        {left === 0 ? "Well done! A new book is on your pile." : books ? `Books on your pile: ${books}` : "Finish a session to add a book to the pile."}
      </p>
    </>
  );
}

const toppings = [
  { id: "milk", label: "Warm milk" },
  { id: "chocolate", label: "Chocolate" },
  { id: "cream", label: "Cream" },
  { id: "marshmallows", label: "Marshmallows" },
  { id: "cinnamon", label: "Cinnamon" },
];

/** Kitchen: build a mug of hot chocolate. */
export function HotChocolate() {
  const [added, setAdded] = useState<string[]>([]);
  const has = (id: string) => added.includes(id);
  const done = added.length === toppings.length;
  const level = (has("milk") ? 42 : 0) + (has("chocolate") ? 34 : 0);
  return (
    <>
      <h2 className={title}>Make hot chocolate</h2>
      <svg viewBox="0 0 200 190" aria-hidden="true" className="mx-auto w-40">
        {done && (
          <g className="steam-up" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".8">
            <path d="M80 44q-12-14 0-28" />
            <path d="M112 40q-12-14 0-28" />
          </g>
        )}
        <clipPath id="mug-inside">
          <path d="M44 70h108v88q0 18-18 18H62q-18 0-18-18Z" />
        </clipPath>
        <path d="M150 92h18a22 22 0 0 1 0 50h-18" fill="none" stroke="#fff" strokeWidth="12" />
        <path d="M44 70h108v88q0 18-18 18H62q-18 0-18-18Z" fill="#ffffff40" />
        <g clipPath="url(#mug-inside)">
          <rect x="40" y={178 - level * 1.25} width="120" height="120" fill={has("chocolate") ? (has("milk") ? "#8a5638" : "#5b3526") : "#fff4e2"} style={{ transition: "y .6s, fill .6s" }} />
        </g>
        <path d="M44 70h108v88q0 18-18 18H62q-18 0-18-18Z" fill="none" stroke="#fff" strokeWidth="7" />
        {has("cream") && <path d="M42 76q-6-20 16-20 6-20 28-14 20-16 34 4 28-2 32 18 6 10-8 14Z" fill="#fffaf0" />}
        {has("marshmallows") && (
          <g fill="#ffd3e0" stroke="#e8a5bb" strokeWidth="2">
            <rect x="64" y="42" width="20" height="17" rx="6" transform="rotate(-14 74 50)" />
            <rect x="92" y="34" width="20" height="17" rx="6" />
            <rect x="116" y="44" width="20" height="17" rx="6" transform="rotate(16 126 52)" />
          </g>
        )}
        {has("cinnamon") && <path d="m122 62 34-46 10 7-33 45Z" fill="#a8643a" stroke="#7a4326" strokeWidth="2" />}
      </svg>
      <div className="flex flex-wrap justify-center gap-2">
        {toppings.map((t) => (
          <button key={t.id} type="button" disabled={has(t.id)} onClick={() => setAdded([...added, t.id])} className="min-h-11 rounded-xl border-2 border-white/45 px-3 text-[15px] font-bold hover:bg-white/15 disabled:border-transparent disabled:bg-white/20 disabled:opacity-70">
            {t.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-center text-[15px]">
        {done ? "Perfect! Careful, it's hot." : added.length ? `${toppings.length - added.length} more to go` : "Tap to add things to the mug."}
      </p>
      {added.length > 0 && (
        <button type="button" className={`${soft} mx-auto`} onClick={() => setAdded([])}>
          Make another
        </button>
      )}
    </>
  );
}

const channels: { id: SoundId; label: string }[] = [
  { id: "music", label: "Soft music" },
  { id: "rain", label: "Rain" },
  { id: "fire", label: "Fireplace" },
];
export type Volumes = Record<SoundId, number>;

/** Music room: mix your own cosy sound. It keeps playing in every room. */
export function SoundMixer({ volumes, onChange }: { volumes: Volumes; onChange: (id: SoundId, volume: number) => void }) {
  const playing = Object.values(volumes).some(Boolean);
  return (
    <>
      <h2 className={title}>Mix your cosy sound</h2>
      {channels.map((c) => (
        <label key={c.id} className="grid gap-1 font-bold">
          {c.label}
          <input type="range" min={0} max={1} step={0.05} value={volumes[c.id]} onChange={(e) => onChange(c.id, Number(e.target.value))} className="h-8 w-full accent-[#ffd769]" />
        </label>
      ))}
      <button
        type="button"
        className={`${solid} mx-auto`}
        onClick={() => {
          const next = playing ? [0, 0, 0] : [0.7, 0.35, 0.4];
          channels.forEach((c, i) => onChange(c.id, next[i]));
        }}
      >
        {playing ? "Turn it off" : "Play something cosy"}
      </button>
      <p className="text-center text-[15px]">It keeps playing while you visit the other rooms.</p>
    </>
  );
}

/** Keeps one sound machine alive for the whole house. */
export function useSounds() {
  const machine = useRef<CosySounds | null>(null);
  const [volumes, setVolumes] = useState<Volumes>({ music: 0, rain: 0, fire: 0 });
  useEffect(() => () => machine.current?.stop(), []);
  const change = (id: SoundId, volume: number) => {
    machine.current ??= new CosySounds();
    machine.current.set(id, volume);
    setVolumes((v) => ({ ...v, [id]: volume }));
  };
  return { volumes, change };
}

/** Attic: the eight stars of a hidden heart, in room coordinates. */
export const heartStars: [number, number][] = [
  [800, 210], [868, 150], [946, 168], [962, 246], [800, 410], [638, 246], [654, 168], [732, 150],
];

export function StarHint({ found, onReset }: { found: number; onReset: () => void }) {
  const done = found === heartStars.length;
  return (
    <>
      <h2 className={title}>Join the stars</h2>
      <p aria-live="polite">
        {done ? "You found the hidden heart! Now close your eyes and make a wish." : `Tap the bright stars in the big window. ${found} of ${heartStars.length} found.`}
      </p>
      {found > 0 && (
        <button type="button" className={soft} onClick={onReset}>
          Start again
        </button>
      )}
    </>
  );
}

export const gadgetCode = [
  { id: "lights", label: "Lights", code: "lights.glow()", says: "The room is glowing." },
  { id: "robot", label: "Robot", code: "robot.dance()", says: "The robot is dancing!" },
  { id: "rocket", label: "Rocket", code: "rocket.launch()", says: "3, 2, 1, lift off!" },
];

/** Bedroom: run a line of code and the room does it. The last line puts her to sleep. */
export function BedroomCode({ gadgets, asleep, onRun, onSleep }: { gadgets: string[]; asleep: boolean; onRun: (id: string) => void; onSleep: (value: boolean) => void }) {
  const [log, setLog] = useState<{ code: string; says: string }[]>([]);
  const add = (code: string, says: string) => setLog((l) => [...l, { code, says }].slice(-3));
  return (
    <>
      <h2 className={title}>{asleep ? "Shh, she is sleeping" : "Code the bedroom"}</h2>
      <div role="log" aria-label="Code" className="min-h-[132px] rounded-xl bg-[#0f102b] p-3.5 text-[15px] leading-snug">
        {!log.length && <p className="text-[#aab0e6]">{"// tap a button to run some code"}</p>}
        {log.map((l, i) => (
          <p key={i} className="mb-1.5">
            <span className="font-bold text-[#7fe0b0]">&gt; {l.code}</span>
            <br />
            {l.says}
          </p>
        ))}
      </div>
      {asleep ? (
        <button
          type="button"
          className={solid}
          onClick={() => {
            onSleep(false);
            add("hanaan.wakeUp()", "Good morning!");
          }}
        >
          Wake her up
        </button>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2">
            {gadgetCode.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={gadgets.includes(g.id)}
                className="min-h-11 rounded-xl border-2 border-white/45 px-1 font-bold hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-[#352b47]"
                onClick={() => {
                  const on = gadgets.includes(g.id);
                  onRun(g.id);
                  add(on ? g.code.replace(/\w+\(\)/, "stop()") : g.code, on ? "Stopped." : g.says);
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={solid}
            onClick={() => {
              onSleep(true);
              add("hanaan.sleep()", "Good night. Zzz...");
            }}
          >
            Go to sleep
          </button>
        </>
      )}
    </>
  );
}
