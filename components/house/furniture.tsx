import { useId } from "react";
import Outside from "./outside";
import type { Sky } from "./skies";

const colours = ["#6d8fd8", "#e58fb0", "#8fc7a8", "#e9b96a", "#a68be0", "#d77f6b", "#5f7fb5", "#f0d9b8"];

/** A row of books. The sizes look random but never change. */
export function Books({ x, y, width, seed = 1 }: { x: number; y: number; width: number; seed?: number }) {
  const books: React.ReactNode[] = [];
  let at = 0;
  for (let i = 0; at < width - 30; i++) {
    const w = 15 + ((i * 7 + seed * 5) % 15);
    const h = 66 + ((i * 13 + seed * 11) % 32);
    const colour = colours[(i * 3 + seed) % colours.length];
    const lean = (i + seed) % 9 === 0 ? -9 : 0;
    books.push(
      <g key={i} transform={`translate(${x + at} ${y - h}) rotate(${lean} 0 ${h})`}>
        <rect width={w} height={h} rx="2.5" fill={colour} />
        <rect x={w - 4} width="4" height={h} fill="#000" opacity=".16" />
        <path d={`M3 ${h * 0.2}H${w - 4}M3 ${h * 0.26}H${w - 4}`} stroke="#fff" strokeWidth="2" opacity=".55" />
      </g>,
    );
    at += w + (lean ? 13 : 1.5);
  }
  return <>{books}</>;
}

/** A window you can look out of. The world outside is the same one you saw before you came in. */
export function RoomWindow({ sky, x, y, w, h, round }: { sky: Sky; x: number; y: number; w: number; h: number; round?: boolean }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const shape = round
    ? `M${x} ${y + h / 2}a${w / 2} ${h / 2} 0 1 1 ${w} 0a${w / 2} ${h / 2} 0 1 1 ${-w} 0Z`
    : `M${x} ${y + h}V${y + w / 2.6}Q${x} ${y} ${x + w / 2} ${y}T${x + w} ${y + w / 2.6}V${y + h}Z`;
  return (
    <g>
      <clipPath id={id}>
        <path d={shape} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <svg x={x} y={y} width={w} height={h} viewBox="420 30 860 760" preserveAspectRatio="xMidYMid slice">
          <Outside sky={sky} />
        </svg>
      </g>
      <path d={shape} fill="none" stroke="#7a5140" strokeWidth="22" />
      <path d={shape} fill="none" stroke="#a87358" strokeWidth="8" />
      <path d={round ? `M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}` : `M${x + w / 3} ${y + 26}V${y + h}M${x + (w * 2) / 3} ${y + 26}V${y + h}M${x} ${y + h * 0.5}H${x + w}`} stroke="#7a5140" strokeWidth="9" />
      {!round && <path d={`M${x - 34} ${y + h}h${w + 68}v20h${-w - 68}Z`} fill="#8f6049" />}
    </g>
  );
}

export function Glow({ x, y, r, colour = "#ffcb6b", strength = 0.6 }: { x: number; y: number; r: number; colour?: string; strength?: number }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  return (
    <>
      <radialGradient id={id}>
        <stop stopColor={colour} stopOpacity={strength} />
        <stop offset="1" stopColor={colour} stopOpacity="0" />
      </radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </>
  );
}

export function StringLights({ y, lit }: { y: number; lit: boolean }) {
  const points = Array.from({ length: 25 }, (_, i) => ({ x: i * 68 - 16, drop: Math.abs(Math.sin((i / 6) * Math.PI)) * 46 }));
  return (
    <g>
      <path d={`M${points.map((p) => `${p.x} ${y + p.drop}`).join("L")}`} fill="none" stroke="#3a2c34" strokeWidth="3" />
      {points.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${y + p.drop + 9})`}>
          {lit && <circle r="24" fill={["#ffd98a", "#ffb7c9", "#bcd2ff"][i % 3]} opacity=".28" className="twinkle" style={{ animationDelay: `${-i * 0.37}s` }} />}
          <ellipse rx="6" ry="9" fill={lit ? ["#ffe9b0", "#ffd0dc", "#d8e5ff"][i % 3] : "#cdbfb6"} />
        </g>
      ))}
    </g>
  );
}

export function Fire({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={-30} r={170} colour="#ff9d4d" strength={0.75} />
      <g className="flame"><path d="M0-128C44-84 62-52 48-14 40 8-40 8-48-14-60-50-22-66 0-128Z" fill="#ff8a3c" /></g>
      <g className="flame flame-2"><path d="M-6-92C30-58 38-36 28-12 20 4-26 4-32-12-38-36-14-46-6-92Z" fill="#ffb84d" /></g>
      <g className="flame flame-3"><path d="M2-56C20-34 22-20 14-8 8 0-12 0-16-8-20-22-4-30 2-56Z" fill="#fff0b0" /></g>
      <path d="M-66 2 58-14 62 0-60 18ZM-60-14 64 4 58 18-66 0Z" fill="#6b4636" />
    </g>
  );
}

export function Plant({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[-58, -34, -12, 12, 34, 58].map((turn, i) => (
        <path key={turn} d="M0 0C-20-40-14-86 0-112 14-86 20-40 0 0Z" fill={i % 2 ? "#5f9e78" : "#47825f"} transform={`rotate(${turn})`} />
      ))}
      <path d="M-34-4h68l-10 56h-48Z" fill="#e8dccf" />
      <path d="M12-4h22l-10 56H8Z" fill="#000" opacity=".1" />
    </g>
  );
}

/** Walls, floor and ceiling lights, shared by every room. */
export function Shell({ wall, floor, panel, children }: { wall: [string, string]; floor: [string, string]; panel?: string; children?: React.ReactNode }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  return (
    <>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={wall[0]} />
          <stop offset="1" stopColor={wall[1]} />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={floor[0]} />
          <stop offset="1" stopColor={floor[1]} />
        </linearGradient>
      </defs>
      <rect width="1600" height="720" fill={`url(#${id}w)`} />
      {panel && (
        <>
          <rect y="540" width="1600" height="180" fill={panel} />
          {Array.from({ length: 21 }, (_, i) => (
            <path key={i} d={`M${i * 80} 548V720`} stroke="#000" strokeWidth="3" opacity=".12" />
          ))}
          <rect y="532" width="1600" height="16" fill="#fff" opacity=".22" />
        </>
      )}
      <rect y="712" width="1600" height="188" fill={`url(#${id}f)`} />
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} d={`M${i * 100} 712 ${800 + (i * 100 - 800) * 1.7} 900`} stroke="#000" strokeWidth="3" opacity=".16" />
      ))}
      <rect y="704" width="1600" height="12" fill="#000" opacity=".22" />
      {children}
    </>
  );
}
