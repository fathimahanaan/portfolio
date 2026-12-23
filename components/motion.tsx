"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useSite } from "@/components/site-provider";
import { burst } from "@/lib/motion";

/**
 * True while decorative animation should run for this element: the visitor switched it on,
 * the tab is visible, motion is allowed, and the element (if given) is on screen.
 */
export function useMotion(target?: React.RefObject<Element | null>) {
  const { moving } = useSite();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = target?.current;
    if (!el || !moving) return;
    const watcher = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" });
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [target, moving]);

  return moving && (!target || inView);
}

/**
 * While animations run, marks every page block that is off screen with data-offscreen,
 * so the CSS can pause the animations inside it.
 */
export function OffscreenPauser() {
  const { moving, dark } = useSite();
  const pathname = usePathname();

  useEffect(() => {
    if (!moving) return;
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting)),
      { rootMargin: "120px" },
    );
    // Wait a frame so the blocks of a new page or of hacker mode are in place.
    const frame = requestAnimationFrame(() => document.querySelectorAll("header, section, footer").forEach((el) => watcher.observe(el)));
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      document.querySelectorAll("[data-offscreen]").forEach((el) => el.removeAttribute("data-offscreen"));
    };
  }, [moving, pathname, dark]);

  return null;
}

/** The button that starts and stops the decorative animations. */
export function AnimationToggle({ className = "", icon = false, sparkle = false }: { className?: string; icon?: boolean; sparkle?: boolean }) {
  const { animating, moving, calm, toggleAnimation } = useSite();
  const button = useRef<HTMLButtonElement>(null);
  const started = useRef(false);

  // A little burst once the animations are really running.
  useEffect(() => {
    if (moving && started.current) burst(button.current, 26);
    started.current = false;
  }, [moving]);

  return (
    <button
      ref={button}
      type="button"
      disabled={calm}
      onClick={() => {
        started.current = sparkle && !animating;
        toggleAnimation();
      }}
      className={`${className} disabled:cursor-not-allowed disabled:opacity-70`}
    >
      {icon && (
        <span aria-hidden="true" className="cta-dot">
          {animating && !calm ? (
            <span className="flex gap-1">
              <span className="h-3 w-1 rounded-full bg-current" />
              <span className="h-3 w-1 rounded-full bg-current" />
            </span>
          ) : (
            <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-current" />
          )}
        </span>
      )}
      {icon && (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="twinkle cta-star">
          <path d="M12 1c1 6 5 10 11 11-6 1-10 5-11 11-1-6-5-10-11-11 6-1 10-5 11-11Z" />
        </svg>
      )}
      {calm ? "Reduced motion is on" : animating ? "Stop animation" : "Start animation"}
    </button>
  );
}
