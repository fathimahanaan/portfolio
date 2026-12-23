import { useId } from "react";

export const ink = "#3a2d5c";
const line = { stroke: ink, strokeWidth: 6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** The friendly baby dragon. She faces right. */
export function Dragon({ colour = "#8fd6b4", className = "" }: { colour?: string; className?: string }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const skin = `url(#s${id})`;
  const wing = `url(#w${id})`;
  return (
    <svg viewBox="0 0 340 280" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`s${id}`} gradientUnits="userSpaceOnUse" cx="190" cy="60" r="230">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor={ink} stopOpacity=".3" />
        </radialGradient>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe38a" />
          <stop offset="1" stopColor="#f79fb8" />
        </linearGradient>
      </defs>
      {[colour, skin].map((fill, layer) => (
        <g key={layer} {...line} stroke={layer ? "none" : ink} fill={fill} className="[&_path]:transition-[fill] [&_path]:duration-700">
          <path d="M112 226C58 236 14 206 22 158c3-20 30-18 28 2-2 26 26 38 62 22Z" />
          <path d="M94 128c-20 26-24 68 2 96 22 24 82 28 108 4 26-26 26-70 4-104Z" />
          <path d="M92 214c-10 14-8 38 4 44h38c10-12 4-36-8-44ZM160 220c-8 12-6 34 4 40h38c10-12 4-32-6-40Z" />
        </g>
      ))}
      <path d="M36 150 12 136 26 108l26 20Z" fill="#ffd769" {...line} />
      <path d="M168 138c30 6 40 30 34 62-6 22-34 28-52 18 4-24 8-52 18-80Z" fill="#fff6dc" stroke="none" />
      <path d="M170 164c12 4 22 4 32 1M164 188c14 5 26 5 38 1" fill="none" {...line} strokeWidth="4" opacity=".3" />
      <g fill="#ffd769" {...line}>
        <path d="M196 52c-10-12-12-28-6-42 12 6 20 18 22 32ZM238 40c-4-14 0-28 10-38 8 12 10 24 6 38Z" />
        <path d="M150 92l-24-4 12 24ZM118 126l-24 0 14 22Z" />
      </g>
      {[colour, skin].map((fill, layer) => (
        <g key={layer} {...line} stroke={layer ? "none" : ink} fill={fill} className="[&_path]:transition-[fill] [&_path]:duration-700">
          <path d="M152 100c0-44 36-68 76-64 34 2 54 24 58 48 26 4 36 22 30 40-8 24-38 34-74 34-54 2-90-20-90-58Z" />
          <path d="M160 92c-16-12-32-14-46-8 6 18 22 30 44 30Z" />
        </g>
      ))}
      <ellipse cx="232" cy="96" rx="14" ry="19" fill={ink} />
      <circle cx="237" cy="88" r="6" fill="#fff" />
      <circle cx="227" cy="104" r="3" fill="#fff" />
      <path d="M216 68c8-7 20-8 28-3" fill="none" {...line} strokeWidth="5" />
      <ellipse cx="212" cy="124" rx="14" ry="8" fill="#f0719a" opacity=".55" />
      <circle cx="294" cy="102" r="4" fill={ink} />
      <path d="M252 126c14 10 32 8 44-4" fill="none" {...line} strokeWidth="5" />
      <path d="M262 130l6 11 8-9Z" fill="#fff" {...line} strokeWidth="3.5" />
      <path d="M190 178c14 0 24 6 28 16-10 8-24 6-34-2" fill={colour} {...line} className="transition-[fill] duration-700" />
      <g className="wing">
        <path d="M134 172C118 116 78 84 22 88c14 14 16 28 8 42 18-2 28 6 30 22 16-6 28 0 34 16 14-6 28-4 40 4Z" fill={wing} {...line} />
        <path d="M128 164C112 134 84 112 52 104M110 158c-14-10-28-18-44-20" fill="none" {...line} strokeWidth="4" opacity=".45" />
      </g>
    </svg>
  );
}
