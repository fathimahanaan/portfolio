"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { moods, outfits, type Mood, type Outfit } from "@/data/moods";
import { isPaused, prefersCalm, wait } from "@/lib/motion";

type Site = {
  mood: Mood;
  outfit: Outfit;
  dark: boolean;
  still: boolean;
  bubble: string;
  setMood: (mood: Mood) => void;
  nextMood: () => void;
  toggleLights: () => void;
  toggleStill: () => void;
  say: (words: string) => void;
  /** True when the visitor has already seen another page of this site. */
  cameFromInside: () => boolean;
};

const SiteContext = createContext<Site | null>(null);

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside SiteProvider");
  return site;
}

export default function SiteProvider({ children }: { children: React.ReactNode }) {
  const [mood, changeMood] = useState<Mood>("blue");
  const [outfit, setOutfit] = useState<Outfit>("blue");
  const [dark, setDark] = useState(false);
  const [still, setStill] = useState(false);
  const [bubble, setBubble] = useState("");
  const [curtain, setCurtain] = useState<{ kind: "off" | "on"; text: string } | null>(null);
  const busy = useRef(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const router = useRouter();
  const pathname = usePathname();
  const firstPath = useRef(pathname);
  const moved = useRef(false);

  useEffect(() => {
    if (pathname !== firstPath.current) moved.current = true;
  }, [pathname]);

  const say = useCallback((words: string) => {
    setBubble(words);
    clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(""), 2600);
  }, []);

  const setMood = useCallback(
    (next: Mood) => {
      changeMood(next);
      if (next !== "rainbow") setOutfit(next);
      say(moods.find((m) => m.id === next)?.says ?? "");
    },
    [say],
  );

  const nextMood = useCallback(() => {
    const now = outfits.indexOf(mood as Outfit);
    setMood(outfits[(now + 1) % outfits.length]);
  }, [mood, setMood]);

  // Rainbow: she changes her hoodie again and again.
  useEffect(() => {
    if (mood !== "rainbow" || dark || prefersCalm()) return;
    const timer = setInterval(() => {
      if (!isPaused()) setOutfit((o) => outfits[(outfits.indexOf(o) + 1) % outfits.length]);
    }, 2200);
    return () => clearInterval(timer);
  }, [mood, dark]);

  // The colours in globals.css follow these attributes on <html>.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mood = mood;
    root.toggleAttribute("data-dark", dark);
    root.toggleAttribute("data-still", still);
  }, [mood, dark, still]);

  // Load the other hoodies early, so changing colour is instant.
  useEffect(() => {
    const load = () =>
      [...outfits, "black"].forEach((o) => {
        for (const kind of ["girl", "ok", "peek", "desk", "sleep"]) new Image().src = `/images/${kind}-${o}.webp`;
      });
    const timer = setTimeout(load, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleLights = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const next = !dark;
    const animated = !prefersCalm() && !isPaused();
    if (next && animated) {
      setCurtain({ kind: "off", text: "" });
      const type = async (line: string) => {
        for (let i = 1; i <= line.length; i++) {
          setCurtain({ kind: "off", text: `${line.slice(0, i)}_` });
          await wait(30);
        }
      };
      await wait(520);
      await type("I said don't!");
      await wait(650);
      await type("entering hacker mode");
      await wait(300);
    }
    setBubble("");
    setDark(next);
    document.documentElement.toggleAttribute("data-dark", next);
    if (pathname !== "/") router.push("/");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!next) {
      if (animated) {
        setCurtain({ kind: "on", text: "" });
        await wait(400);
      }
      say("Good morning!");
    }
    setCurtain(null);
    busy.current = false;
  }, [dark, pathname, router, say]);

  const value = useMemo<Site>(
    () => ({ mood, outfit, dark, still, bubble, setMood, nextMood, toggleLights, toggleStill: () => setStill((s) => !s), say, cameFromInside: () => moved.current }),
    [mood, outfit, dark, still, bubble, setMood, nextMood, toggleLights, say],
  );

  return (
    <SiteContext value={value}>
      {children}
      {curtain && (
        <div
          aria-live="polite"
          className={`fixed inset-0 z-[99] grid place-items-center font-mono text-[clamp(18px,4vw,30px)] font-bold text-mist [text-shadow:0_0_24px_#2ee87a] ${
            curtain.kind === "off" ? "animate-power-off bg-[#030604]" : "animate-power-on bg-white"
          }`}
        >
          {curtain.text}
        </div>
      )}
    </SiteContext>
  );
}
