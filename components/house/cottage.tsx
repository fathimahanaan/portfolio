import { useId } from "react";

/** The little fantasy house seen from outside. Drawn in the same 1600 by 900 space as Outside. */
export default function Cottage({ snow, dark, open }: { snow: boolean; dark: boolean; open: boolean }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const url = (n: string) => `url(#${id}${n})`;
  const pane = dark ? url("lit") : "#cfeaf7";
  const Window = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
    <g transform={`translate(${x} ${y})`}>
      {dark && <ellipse cx={w / 2} cy={h / 2} rx={w * 1.6} ry={h * 1.3} fill={url("halo")} />}
      <path d={`M0 ${h}V${w / 2}A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2}V${h}Z`} fill={pane} stroke="#6b4636" strokeWidth="8" />
      <path d={`M${w / 2} 2V${h}M0 ${h * 0.58}H${w}`} stroke="#6b4636" strokeWidth="5" />
      <path d={`M-10 ${h + 2}H${w + 10}v10H-10Z`} fill={snow ? "#fff" : "#8a5d46"} />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`${id}wall`} x1="0" x2="1">
          <stop stopColor="#fbf1e2" />
          <stop offset="1" stopColor="#dcc4ae" />
        </linearGradient>
        <linearGradient id={`${id}roof`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8d6fc4" />
          <stop offset="1" stopColor="#4d3a86" />
        </linearGradient>
        <linearGradient id={`${id}door`} x1="0" x2="1">
          <stop stopColor="#4b6fc9" />
          <stop offset="1" stopColor="#334f9e" />
        </linearGradient>
        <radialGradient id={`${id}lit`}>
          <stop stopColor="#fff4c4" />
          <stop offset="1" stopColor="#ffb95a" />
        </radialGradient>
        <radialGradient id={`${id}halo`}>
          <stop stopColor="#ffcf7a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse cx="800" cy="768" rx="400" ry="30" fill="#1b2150" opacity=".28" filter={url("blur")} />

      <g className="smoke" fill="#fff" opacity=".55" filter={url("blur")}>
        <circle cx="664" cy="300" r="16" />
        <circle cx="664" cy="300" r="22" />
        <circle cx="664" cy="300" r="28" />
      </g>
      <path d="M640 310h48v120h-48Z" fill="#a06f5c" />
      <path d="M676 310h12v120h-12Z" fill="#000" opacity=".15" />
      <path d="M632 300h64v18h-64Z" fill={snow ? "#fff" : "#8a5d46"} />

      {/* tower */}
      <path d="M920 430h150v338H920Z" fill={url("wall")} />
      <path d="M1034 430h36v338h-36Z" fill="#000" opacity=".1" />
      <path d="M995 210Q1010 360 1106 440 995 474 884 440 980 360 995 210Z" fill={url("roof")} />
      {snow && <path d="M995 210Q1010 360 1106 440 1080 428 1062 444 1042 424 1020 446 996 426 972 446 950 426 930 444 910 430 884 440 980 360 995 210Z" fill="#fff" opacity=".93" />}
      <path d="M995 214V178l30 12-30 12" fill="#f7a8c4" stroke="#6b4636" strokeWidth="4" strokeLinejoin="round" />
      <Window x={966} y={492} w={58} h={86} />

      {/* main house */}
      <path d="M560 500h380v268H560Z" fill={url("wall")} />
      <path d="M560 500h380v34H560Z" fill="#000" opacity=".12" />
      <path d="M572 768V534M928 768V534M560 640h110M830 640h110" stroke="#8a5d46" strokeWidth="14" />
      <path d="M750 316Q830 440 990 508 960 532 930 520H570Q540 532 510 508 670 440 750 316Z" fill={url("roof")} />
      <path d="M560 500q40-18 80 0t80 0 80 0 80 0 60 0M620 452q34-16 68 0t68 0 68 0 60 0M680 402q30-14 60 0t60 0 30 0" fill="none" stroke="#fff" strokeWidth="4" opacity=".16" />
      {snow && <path d="M750 316Q830 440 990 508 968 500 948 522 922 498 894 524 862 496 828 524 794 496 758 524 722 496 688 524 654 498 622 522 594 498 566 520 540 500 510 508 670 440 750 316Z" fill="#fff" opacity=".95" />}
      <circle cx="750" cy="446" r="30" fill={pane} stroke="#6b4636" strokeWidth="8" />
      <path d="M750 418v56M722 446h56" stroke="#6b4636" strokeWidth="5" />
      <Window x={592} y={566} w={62} h={92} />
      <Window x={846} y={566} w={62} h={92} />

      {/* door */}
      {(dark || open) && <ellipse cx="750" cy="770" rx="180" ry="44" fill={url("halo")} />}
      <path d="M694 768V650a56 56 0 0 1 112 0v118Z" fill={url("lit")} stroke="#6b4636" strokeWidth="10" />
      <g className="door" style={{ transform: open ? "scaleX(.12)" : undefined }}>
        <path d="M698 768V650a52 52 0 0 1 104 0v118Z" fill={url("door")} />
        <path d="M724 768V604M750 768V598M776 768V604" stroke="#1f3270" strokeWidth="3" opacity=".5" />
        <circle cx="750" cy="642" r="17" fill="#ffe9a8" stroke="#1f3270" strokeWidth="4" />
        <circle cx="788" cy="704" r="6" fill="#ffd257" />
      </g>
      <path d="M680 768h140v14H680ZM664 782h172v14H664Z" fill={snow ? "#f4f7ff" : "#b99a84"} />
      <path d="M690 796Q640 850 560 900H940Q860 850 810 796Z" fill={snow ? "#c9d4f0" : "#d8c4a6"} opacity=".9" />

      {/* lanterns */}
      {[600, 900].map((x) => (
        <g key={x} transform={`translate(${x} 722)`}>
          {dark && <circle cx="0" cy="0" r="74" fill={url("halo")} />}
          <path d="M-3 18h6v66h-6Z" fill="#4a352b" />
          <path d="M-13-18h26l4 36h-34Z" fill={dark ? "#ffd98a" : "#fff3cf"} stroke="#4a352b" strokeWidth="4" />
          <path d="M-18-18 0-34 18-18Z" fill={snow ? "#fff" : "#4a352b"} />
        </g>
      ))}
    </g>
  );
}
