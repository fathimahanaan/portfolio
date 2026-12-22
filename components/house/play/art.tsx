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

export type IconId = "crown" | "castle" | "wand" | "moon" | "potion" | "egg" | "star" | "crystal" | "spirit" | "code" | "circuit" | "berry" | "cookie" | "cheese" | "apple";

export const iconNames: Record<IconId, string> = {
  crown: "Crown", castle: "Castle", wand: "Magic wand", moon: "Moon", potion: "Potion", egg: "Dragon egg", star: "Star",
  code: "Code", circuit: "Circuit", crystal: "Crystal", spirit: "Forest friend", berry: "Berry", cookie: "Cookie", cheese: "Cheese", apple: "Apple",
};

const star = "M50 8 62 37 93 40 69 60 77 91 50 74 23 91 31 60 7 40 38 37Z";

/** Small pictures used on cards, buttons and islands. */
export function Icon({ id, className = "", colour }: { id: IconId; className?: string; colour?: string }) {
  const s = { ...line, strokeWidth: 5 };
  return (
    <svg viewBox="0 0 100 100" className={`overflow-visible ${className}`} aria-hidden="true">
      {id === "crown" && (
        <g {...s}>
          <path d="M14 78 8 30l22 18L50 16l20 32 22-18-6 48Z" fill="#ffd769" />
          <path d="M14 78h72v10H14Z" fill="#f5b942" />
          <circle cx="50" cy="62" r="7" fill="#f0719a" strokeWidth="4" />
          <circle cx="8" cy="28" r="5" fill="#8fb6f5" strokeWidth="4" /><circle cx="50" cy="14" r="5" fill="#8fb6f5" strokeWidth="4" /><circle cx="92" cy="28" r="5" fill="#8fb6f5" strokeWidth="4" />
        </g>
      )}
      {id === "castle" && (
        <g {...s}>
          <path d="M28 46h44v46H28Z" fill="#f3ecff" /><path d="M10 44h22v48H10ZM68 44h22v48H68Z" fill="#e2d5fb" />
          <path d="M6 44 21 14l15 30ZM64 44 79 14l15 30Z" fill="#7a5fc7" /><path d="M32 46 50 8l18 38Z" fill="#f0719a" />
          <path d="M42 92V74a8 8 0 0 1 16 0v18Z" fill="#4b5fae" />
        </g>
      )}
      {id === "wand" && (
        <g {...s}>
          <path d="m18 92 34-42 9 7-34 42Z" fill="#b99af0" />
          <path d="M66 4 73 24 94 26 78 40 83 61 65 50 46 60 52 40 37 26 58 24Z" fill="#ffd769" />
        </g>
      )}
      {id === "moon" && <path d="M66 10C34 10 12 32 14 58c2 24 26 36 50 32 12-2 22-10 26-20C58 74 42 42 66 10Z" fill="#ffe9a8" {...s} />}
      {id === "potion" && (
        <g {...s}>
          <path d="M40 14v26C24 46 14 58 14 70c0 14 14 22 36 22s36-8 36-22c0-12-10-24-26-30V14Z" fill="#eaf3ff" />
          <path d="M17 62h66c8 18-8 30-33 30S9 80 17 62Z" fill={colour ?? "#b99af0"} stroke="none" className="transition-[fill] duration-500" />
          <path d="M40 14v26C24 46 14 58 14 70c0 14 14 22 36 22s36-8 36-22c0-12-10-24-26-30V14Z" fill="none" />
          <path d="M36 4h28v12H36Z" fill="#b97f5c" /><circle cx="40" cy="74" r="4" fill="#fff" stroke="none" opacity=".8" /><circle cx="58" cy="80" r="3" fill="#fff" stroke="none" opacity=".8" />
        </g>
      )}
      {id === "egg" && (
        <g {...s}>
          <path d="M50 6C74 6 88 40 88 60c0 22-16 34-38 34S12 82 12 60C12 40 26 6 50 6Z" fill="#c9f0dd" />
          <g fill="#6fc7a0" stroke="none"><circle cx="36" cy="38" r="8" /><circle cx="64" cy="52" r="10" /><circle cx="38" cy="70" r="7" /><circle cx="58" cy="26" r="5" /></g>
        </g>
      )}
      {id === "star" && <path d={star} fill="#ffd769" {...s} />}
      {id === "crystal" && (
        <g {...s}>
          <path d="M50 6 72 30 66 92H34L28 30Z" fill={colour ?? "#8fb6f5"} />
          <path d="M28 30 44 36l6-30M44 36l-2 56M44 36l28-6" fill="none" strokeWidth="3.5" opacity=".5" />
        </g>
      )}
      {id === "spirit" && (
        <g {...s}>
          <path d="M50 20C50 8 62 2 74 6 72 18 62 24 50 20Z" fill="#7cc98f" />
          <path d="M50 20c26 0 38 20 36 42 0 22-14 32-36 32S14 84 14 62c-2-22 10-42 36-42Z" fill={colour ?? "#fff6dc"} />
          <g fill={ink} stroke="none"><ellipse cx="36" cy="56" rx="6" ry="8" /><ellipse cx="64" cy="56" rx="6" ry="8" /></g>
          <circle cx="38" cy="53" r="2.4" fill="#fff" stroke="none" /><circle cx="66" cy="53" r="2.4" fill="#fff" stroke="none" />
          <path d="M44 68c4 4 8 4 12 0" fill="none" strokeWidth="4" />
          <g fill="#f0719a" stroke="none" opacity=".55"><ellipse cx="25" cy="68" rx="6" ry="4" /><ellipse cx="75" cy="68" rx="6" ry="4" /></g>
        </g>
      )}
      {id === "code" && (
        <g {...s}><path d="M8 16h84v58H8Z" fill="#191a3d" /><path d="M36 74h28l6 16H30Z" fill="#c9d3f5" /><path d="M32 34 20 45l12 11M68 34l12 11-12 11" fill="none" stroke="#7fe0b0" strokeWidth="7" /><path d="M55 30 45 60" stroke="#ffd769" strokeWidth="7" /></g>
      )}
      {id === "circuit" && (
        <g {...s}><path d="M50 6C70 6 82 20 82 37c0 14-9 20-14 32H32C27 57 18 51 18 37 18 20 30 6 50 6Z" fill="#ffe38a" /><path d="M32 69h36v12H32ZM38 81h24v11H38Z" fill="#c9d3f5" /><path d="M40 68V46l-7-8M60 68V46l7-8M40 48h20" fill="none" stroke="#e0863a" strokeWidth="5" /></g>
      )}
      {id === "berry" && (
        <g {...s}><circle cx="34" cy="64" r="24" fill="#6f7fe0" /><circle cx="68" cy="66" r="22" fill="#8a6be0" /><path d="M36 40C40 22 54 14 70 14 66 32 54 42 36 40Z" fill="#7cc98f" /></g>
      )}
      {id === "cookie" && (
        <g {...s}><circle cx="50" cy="52" r="40" fill="#e8b277" /><g fill="#7a4a33" stroke="none"><circle cx="36" cy="38" r="7" /><circle cx="62" cy="34" r="6" /><circle cx="68" cy="60" r="7" /><circle cx="44" cy="70" r="7" /><circle cx="26" cy="58" r="5" /></g></g>
      )}
      {id === "cheese" && (
        <g {...s}><path d="M8 48 74 14c12 6 18 20 18 34Z" fill="#ffe38a" /><path d="M8 48h84v36H8Z" fill="#ffd047" /><g fill="#f0b429" stroke="none"><circle cx="30" cy="66" r="8" /><circle cx="62" cy="62" r="6" /><circle cx="76" cy="74" r="5" /></g></g>
      )}
      {id === "apple" && (
        <g {...s}><path d="M50 30C34 18 10 28 12 56c2 24 20 42 38 34 18 8 36-10 38-34 2-28-22-38-38-26Z" fill="#ee6a6a" /><path d="M50 30c0-10 2-16 8-22" fill="none" /><path d="M56 18c6-10 18-12 28-8-4 12-16 16-28 8Z" fill="#7cc98f" /></g>
      )}
    </svg>
  );
}

/** Soft evening sky with real looking clouds, behind the whole playground. */
export function MagicSky() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-linear-to-b from-[#1d1a55] via-[#6a55b8] to-[#f7a9bd]" aria-hidden="true">
      <div className="absolute right-[12%] top-[8%] size-28 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fffdf0,#ffe9b8)] shadow-[0_0_90px_40px_#ffe9b866] sm:size-36" />
      {Array.from({ length: 38 }, (_, i) => (
        <i key={i} className="twinkle absolute rounded-full bg-white" style={{ left: `${(i * 37.7) % 100}%`, top: `${(i * 17.3) % 52}%`, width: 2 + (i % 3), height: 2 + (i % 3), animationDelay: `${-(i % 9) * 0.6}s` }} />
      ))}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        <defs>
          <filter id="fluff" x="-20%" y="-40%" width="140%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="4" seed="8" />
            <feDisplacementMap in="SourceGraphic" scale="110" />
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <g filter="url(#fluff)">
          <g fill="#c9a5dd" opacity=".55"><ellipse cx="260" cy="640" rx="330" ry="60" /><ellipse cx="1330" cy="600" rx="340" ry="56" /></g>
          <g fill="#ffd9dc" opacity=".85"><ellipse cx="800" cy="850" rx="560" ry="90" /><ellipse cx="140" cy="820" rx="360" ry="90" /><ellipse cx="1480" cy="830" rx="380" ry="100" /></g>
          <g fill="#fff4ee"><ellipse cx="420" cy="900" rx="420" ry="66" /><ellipse cx="1200" cy="905" rx="440" ry="66" /></g>
        </g>
      </svg>
    </div>
  );
}
