"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import Image from "next/image";
import Link from "next/link";

const source = `import { database } from './hanaan';

const visitor = await login('guest');
if (!visitor.isCurious) throw new Error('Come back later');

async function breakIn(site) {
  const door = await site.findOpenDoor();
  const projects = await database.projects.find();
  for (const project of projects) {
    await project.build({ tested: true, bugs: 0 });
  }
  return door.unlock(visitor.token);
}

const skills = ['React', 'Node.js', 'Python', 'Azure'];
skills.forEach(skill => console.log('found', skill));

const coffee = await kitchen.refill('extra large');
await breakIn('hanaan');
console.log('almost there...');
`;

export type HackHandle = { open: () => void };

/** Mash any key (or tap) and real-looking code types itself. Just for fun: nothing is hacked. */
export default function HackDialog({ ref }: { ref: Ref<HackHandle> }) {
  const [typed, setTyped] = useState(0);
  const [auto, setAuto] = useState(false);
  const [done, setDone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const screen = useRef<HTMLPreElement>(null);

  useImperativeHandle(ref, () => ({
    open: () => {
      setTyped(0);
      setAuto(false);
      setDone(false);
      dialog.current?.showModal();
    },
  }));

  const type = (letters: number) => setTyped((n) => Math.min(source.length, n + letters));

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => type(5), 25);
    return () => clearInterval(timer);
  }, [auto]);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
    if (typed < source.length) return;
    const timer = setTimeout(() => {
      setAuto(false);
      setDone(true);
    }, 350);
    return () => clearTimeout(timer);
  }, [typed]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const onButton = (e.target as HTMLElement).closest("button, a") && ["Enter", " "].includes(e.key);
    if (done || e.repeat || e.ctrlKey || e.metaKey || onButton || ["Escape", "Tab"].includes(e.key)) return;
    e.preventDefault();
    type(14);
  };

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-label="Hack my site"
      onKeyDown={onKeyDown}
      onClose={() => setAuto(false)}
      className="m-auto w-[min(760px,calc(100vw-28px))] border-2 border-mist bg-night text-mist shadow-[0_0_90px_#2ee87a40] backdrop:bg-night/85"
    >
      <div className="flex items-center justify-between bg-mist px-3.5 text-sm font-bold text-night">
        <span>breaking in</span>
        <button type="button" onClick={close} className="min-h-11 px-2 text-[15px]">
          Close
        </button>
      </div>

      {done ? (
        <div className="px-5 pb-8 pt-6 text-center">
          <Image src="/images/ok-black.webp" alt="" width={300} height={235} className="mx-auto mb-3.5 w-[min(300px,80%)]" />
          <strong className="block text-[clamp(30px,7.5vw,62px)] leading-none tracking-tighter [text-shadow:0_0_30px_#2ee87a99]">ACCESS GRANTED</strong>
          <p className="mx-auto mb-7 mt-3.5 max-w-[44ch] text-ink">Nice typing. You found 12 projects, 24 tools and a lot of coffee.</p>
          <Link href="/projects" onClick={close} className="hack-btn">
            See my projects
          </Link>
        </div>
      ) : (
        <>
          <pre ref={screen} onPointerDown={() => type(26)} className="h-[300px] cursor-pointer select-none overflow-hidden whitespace-pre-wrap break-words p-4 font-mono text-[15px] leading-relaxed">
            {source.slice(0, typed)}_
          </pre>
          <div className="h-3.5 bg-[#17251d]">
            <div className="h-full bg-mist transition-[width] duration-100" style={{ width: `${(typed / source.length) * 100}%` }} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
            <span>Mash your keyboard, or tap the code</span>
            <button type="button" onClick={() => setAuto(true)} className="min-h-12 border-2 border-mist px-6 font-bold">
              Do it for me
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
