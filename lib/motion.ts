export const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * Decorative animations are off until the visitor presses "Start animation".
 * <html data-animate> is only there while they are on, the tab is visible and motion is allowed.
 */
export const isPaused = () => !document.documentElement.hasAttribute("data-animate");
export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Waits like a timer, but stops counting while the tab is hidden. */
export const tick = (ms: number) =>
  new Promise<void>((resolve) => {
    let passed = 0;
    let last = performance.now();
    const frame = (now: number) => {
      if (!document.hidden) passed += now - last;
      last = now;
      if (passed >= ms) resolve();
      else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });

const symbols = ["{ }", "</>", "\u2665", "\u2605", "( )", "+", "#"];
const colours = ["#b5407a", "#4b5fae", "#7a5fc7", "#3f8f66"];

/** Throws little code symbols out of an element. */
export function burst(element: HTMLElement | null, amount: number) {
  const stage = element?.closest<HTMLElement>("header, section");
  if (!element || !stage || isPaused()) return;
  const a = stage.getBoundingClientRect();
  const b = element.getBoundingClientRect();
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement("span");
    bit.setAttribute("aria-hidden", "true");
    bit.className = "pointer-events-none absolute z-10 font-mono text-2xl font-bold";
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.color = colours[i % 4];
    bit.style.left = `${b.left - a.left + b.width / 2}px`;
    bit.style.top = `${b.top - a.top + b.height * 0.3}px`;
    stage.append(bit);
    const angle = Math.PI * (1 + Math.random());
    const distance = 140 + Math.random() * 220;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    bit.animate(
      [
        { transform: "translate(-50%, 0) scale(.3)" },
        { transform: `translate(${x}px, ${y}px) rotate(${x / 3}deg) scale(1.2)`, offset: 0.45, easing: "ease-in" },
        { transform: `translate(${x * 1.3}px, ${y + 260}px) rotate(${x}deg) scale(.7)`, opacity: 0 },
      ],
      { duration: 1500 + Math.random() * 700, easing: "cubic-bezier(.1,.8,.4,1)" },
    ).onfinish = () => bit.remove();
  }
}
