"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { moods, outfits, type Mood, type Outfit } from "@/data/moods";
import { OffscreenPauser } from "@/components/motion";
import { prefersCalm, wait } from "@/lib/motion";

type Site = {
  mood: Mood;
  outfit: Outfit;
  dark: boolean;
  /** The visitor pressed "Start animation". */
  animating: boolean;
  /** Animations are really running: switched on, tab visible and motion allowed. */
  moving: boolean;
  /** The device asks for reduced motion. */
  calm: boolean;
  bubble: string;
  setMood: (mood: Mood) => void;
  nextMood: () => void;
  toggleLights: () => void;
  toggleAnimation: () => void;
  /** Loads the other hoodie pictures, so changing colour is instant. */
  warmOutfits: () => void;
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
  const [animating, setAnimating] = useState(false);
  const [calm, setCalm] = useState(false);
  const [hidden, setHidden] = useState(false);
  const moving = animating && !calm && !hidden;
  const warmed = useRef(false);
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

  // Load the other hoodies only when they are about to be needed, not on every visit.
  const warmOutfits = useCallback(() => {
    if (warmed.current) return;
    warmed.current = true;
    [...outfits, "black"].forEach((o) => {
      for (const kind of ["girl", "ok", "peek", "desk", "sleep"]) new Image().src = `/images/${kind}-${o}.webp`;
    });
  }, []);

  const setMood = useCallback(
    (next: Mood) => {
      warmOutfits();
      changeMood(next);
      if (next !== "rainbow") setOutfit(next);
      say(moods.find((m) => m.id === next)?.says ?? "");
    },
    [say, warmOutfits],
  );

  const nextMood = useCallback(() => {
    const now = outfits.indexOf(mood as Outfit);
    setMood(outfits[(now + 1) % outfits.length]);
  }, [mood, setMood]);

  // Follow the reduced motion setting and whether the tab can be seen.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setCalm(query.matches);
      setHidden(document.hidden);
    };
    update();
    query.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      query.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Rainbow: she changes her hoodie again and again, only while animations run.
  useEffect(() => {
    if (mood !== "rainbow" || dark || !moving) return;
    warmOutfits();
    const timer = setInterval(() => setOutfit((o) => outfits[(outfits.indexOf(o) + 1) % outfits.length]), 2200);
    return () => clearInterval(timer);
  }, [mood, dark, moving, warmOutfits]);

  // The colours in globals.css follow these attributes on <html>.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mood = mood;
    root.toggleAttribute("data-dark", dark);
    root.toggleAttribute("data-animate", moving);
  }, [mood, dark, moving]);

  const toggleLights = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const next = !dark;
    // The flicker and typing always play when the lights are switched, even with the decorative animations off.
    const animated = !prefersCalm();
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
    () => ({
      mood, outfit, dark, animating, moving, calm, bubble, setMood, nextMood, toggleLights,
      toggleAnimation: () => setAnimating((a) => !a), warmOutfits, say, cameFromInside: () => moved.current,
    }),
    [mood, outfit, dark, animating, moving, calm, bubble, setMood, nextMood, toggleLights, warmOutfits, say],
  );

  return (
    <SiteContext value={value}>
      {children}
      <OffscreenPauser />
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
