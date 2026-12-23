import type { Mood } from "@/data/moods";

const heart = "M16 28C-4 13 4 2 11 4c3 1 5 3 5 5 0-2 2-4 5-5 7-2 15 9-5 24Z";
const rainbow = ["#f79fbe", "#ffb48a", "#ffd257", "#83cfa5", "#7ed3cb", "#93b7f5", "#b7a0f0"];

const shapes: Record<Mood, { move: "fall" | "rise" | "drift"; draw: (i: number) => React.ReactNode; flap?: boolean }> = {
  wine: { move: "rise", draw: () => (<><circle cx="16" cy="16" r="10" fill="#ff4a6f" opacity=".28" /><circle cx="16" cy="16" r="5" fill="#ffb27a" /></>) },
  pink: { move: "fall", draw: () => <path d={heart} fill="#f79fbe" /> },
  peach: { move: "fall", draw: () => (<><circle cx="16" cy="18" r="12" fill="#ffb48a" /><path d="M16 7c-4 7-4 15 0 23" fill="none" stroke="#f08d5c" strokeWidth="2" /><path d="M16 8c2-7 8-7 11-5-2 5-6 7-11 5Z" fill="#8fd4ae" /></>) },
  butter: { move: "fall", draw: () => <path d="m16 2 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#ffd257" /> },
  green: { move: "fall", draw: () => (<><path d="M4 28C2 12 12 3 29 3c0 17-9 27-25 25Z" fill="#83cfa5" /><path d="M4 28 22 10" stroke="#fff" strokeWidth="2" opacity=".8" /></>) },
  aqua: { move: "rise", draw: () => (<><circle cx="16" cy="16" r="13" fill="#ffffff70" stroke="#6fcac1" strokeWidth="2" /><path d="M9 14q1-6 7-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></>) },
  blue: { move: "drift", draw: () => null },
  lavender: { move: "drift", flap: true, draw: () => (<><g><path d="M15 16C10 2 0 4 2 12c1 5 7 6 13 4Zm0 1C8 17 4 21 6 26c3 4 9-1 9-9Z" fill="#a98cf0" /></g><g><path d="M17 16C22 2 32 4 30 12c-1 5-7 6-13 4Zm0 1c7 0 11 4 9 9-3 4-9-1-9-9Z" fill="#c3adf7" /></g><path d="M16 11v14" stroke="#352b47" strokeWidth="2" strokeLinecap="round" /></>) },
  rainbow: { move: "rise", draw: (i) => <path d={heart} fill={rainbow[i % 7]} /> },
};

const place = {
  fall: "-top-15 animate-fall",
  rise: "-bottom-15 animate-rise",
  drift: "-left-40 animate-drift",
};

/** Clouds, hearts, bubbles or sparks behind her, one kind for each hoodie. */
export default function World({ mood }: { mood: Mood }) {
  if (mood === "blue") return <Sky />;
  const { move, draw, flap } = shapes[mood];
  const big = move === "drift";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: big ? 7 : 16 }, (_, i) => {
        const size = big ? 30 + (i % 3) * 10 : 18 + ((i * 7) % 20);
        const style = {
          width: size,
          left: big ? undefined : `${(i * 61 + 7) % 100}%`,
          top: big ? `${6 + ((i * 41) % 62)}%` : undefined,
          "--t": `${9 + ((i * 5) % 8)}s`,
          "--w": `${((i % 5) - 2) * 45}px`,
          animationDelay: `${-((i * 3.7) % 17) * (big ? 2.4 : 1)}s`,
        } as React.CSSProperties;
        return (
          <svg key={`${mood}-${i}`} viewBox="0 0 32 32" className={`absolute ${place[move]} ${flap ? "flap" : ""}`} style={style}>
            {draw(i)}
          </svg>
        );
      })}
    </div>
  );
}

/** Soft, real-looking clouds: noise makes the fluffy edges, and light from above makes the depth. */
function Sky() {
  const clouds = [
    { top: 3, width: 460, seed: 4, time: 95, start: 8, opacity: 0.95 },
    { top: 24, width: 330, seed: 11, time: 125, start: 62, opacity: 0.8 },
    { top: 50, width: 540, seed: 23, time: 150, start: 86, opacity: 0.75 },
    { top: 68, width: 380, seed: 37, time: 110, start: 34, opacity: 0.85 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-24 -top-32 size-[560px] rounded-full bg-[radial-gradient(closest-side,#fffdf2,#fff6d855_45%,transparent)]" />
      {clouds.map((cloud) => (
        <svg
          key={cloud.seed}
          viewBox="0 0 400 200"
          className="absolute -left-[560px] animate-[drift_linear_infinite] in-data-animate:will-change-transform"
          style={{ top: `${cloud.top}%`, width: cloud.width, opacity: cloud.opacity, animationDuration: `${cloud.time}s`, animationDelay: `${(-cloud.time * cloud.start) / 100}s` }}
        >
          <defs>
            <filter id={`cloud-${cloud.seed}`} x="-20%" y="-30%" width="140%" height="160%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed={cloud.seed} />
              <feDisplacementMap in="SourceGraphic" scale="52" xChannelSelector="R" yChannelSelector="G" />
              <feGaussianBlur stdDeviation="3.2" />
            </filter>
          </defs>
          <g filter={`url(#cloud-${cloud.seed})`}>
            <g fill="#b9cbea" opacity=".7">
              <ellipse cx="205" cy="128" rx="150" ry="26" />
              <circle cx="150" cy="108" r="38" />
              <circle cx="250" cy="106" r="42" />
            </g>
            <g fill="#fff">
              <ellipse cx="200" cy="112" rx="142" ry="24" />
              <circle cx="142" cy="92" r="36" />
              <circle cx="196" cy="74" r="48" />
              <circle cx="254" cy="90" r="38" />
              <circle cx="104" cy="106" r="22" />
              <circle cx="300" cy="106" r="24" />
            </g>
          </g>
        </svg>
      ))}
    </div>
  );
}
