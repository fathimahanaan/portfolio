import { useId } from "react";
import type { Sky } from "./skies";

/** A steady "random" number, so the picture is the same every time. */
const pick = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

function Pine({ x, y, size, colour, snow }: { x: number; y: number; size: number; colour: string; snow: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-4 0h8v14h-8Z" fill="#4a352b" />
      <path d="M0-96 18-62H8L30-32H14L40 2H-40L-14-32H-30L-8-62H-18Z" fill={colour} />
      <path d="M0-96 18-62H8L30-32H14L40 2H8Q14-40 0-96Z" fill="#000" opacity=".14" />
      {snow && <path d="M0-96 14-69Q6-76 1-68-5-76-13-70ZM8-62 26-38Q14-46 7-37-2-46-10-38-16-44-25-39L-8-62ZM14-32 36-4Q24-13 14-3 4-14-6-3-18-13-34-4L-14-32Z" fill="#fff" opacity=".92" />}
    </g>
  );
}

/** The world around the house: sky, moon or sun, mountains, forest and ground. 1600 by 900. */
export default function Outside({ sky }: { sky: Sky }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const url = (name: string) => `url(#${id}${name})`;
  const white = sky.id === "snow" || sky.id === "aurora";
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={sky.sky[0]} />
          <stop offset=".55" stopColor={sky.sky[1]} />
          <stop offset=".85" stopColor={sky.sky[2]} />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop stopColor={sky.id === "day" ? "#fff6cf" : "#e8ecff"} stopOpacity=".9" />
          <stop offset=".3" stopColor={sky.id === "day" ? "#ffeeb0" : "#c9d3ff"} stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}moon`} cx=".38" cy=".35">
          <stop stopColor="#fffdf4" />
          <stop offset="1" stopColor="#dcdcf2" />
        </radialGradient>
        <linearGradient id={`${id}ground`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={sky.ground} />
          <stop offset="1" stopColor={white ? "#aebbe0" : sky.id === "day" ? "#6fae62" : "#33493f"} />
        </linearGradient>
        <linearGradient id={`${id}aurora`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#b18cff" stopOpacity="0" />
          <stop offset=".35" stopColor="#8f7bff" stopOpacity=".55" />
          <stop offset=".75" stopColor="#5dffc0" stopOpacity=".85" />
          <stop offset="1" stopColor="#5dffc0" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}soft`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id={`${id}haze`} x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>

      <rect width="1600" height="900" fill={url("sky")} />

      {(sky.id === "snow" || sky.id === "aurora") &&
        Array.from({ length: 90 }, (_, i) => (
          <circle key={i} cx={pick(i) * 1600} cy={pick(i + 200) * 470} r={0.8 + pick(i + 400) * 1.9} fill="#fff" className="twinkle" style={{ animationDelay: `${-pick(i + 9) * 4}s` }} />
        ))}

      {sky.id === "aurora" && (
        <g filter={url("soft")}>
          <path className="aurora-a" d="M-60 300C200 120 420 330 700 170S1200 60 1680 230V430C1240 260 980 400 700 360S230 340-60 470Z" fill={url("aurora")} />
          <path className="aurora-b" d="M-60 210C300 300 520 40 860 130S1300 290 1680 90V270C1340 440 1120 270 840 290S320 440-60 350Z" fill={url("aurora")} opacity=".7" />
        </g>
      )}

      {sky.id !== "rain" && (
        <g>
          <circle cx="1120" cy="210" r="260" fill={url("glow")} />
          {sky.id === "day" ? (
            <circle cx="1120" cy="210" r="62" fill="#fff8dc" />
          ) : (
            <g>
              <circle cx="1120" cy="210" r="72" fill={url("moon")} />
              <g fill="#b9bbdc" opacity=".45">
                <circle cx="1098" cy="190" r="13" />
                <circle cx="1140" cy="228" r="17" />
                <circle cx="1142" cy="180" r="7" />
                <circle cx="1104" cy="240" r="8" />
              </g>
            </g>
          )}
        </g>
      )}

      {sky.id === "day" && (
        <g fill="#fff" filter={url("soft")} opacity=".95">
          {[[260, 170, 1], [720, 110, 0.7], [1430, 300, 0.85]].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
              <ellipse cx="0" cy="26" rx="150" ry="24" />
              <circle cx="-54" cy="6" r="42" />
              <circle cx="8" cy="-18" r="58" />
              <circle cx="70" cy="8" r="40" />
            </g>
          ))}
        </g>
      )}
      {sky.id === "rain" && (
        <g fill="#1d2b3d" filter={url("haze")} opacity=".7">
          {[[180, 100, 1.5], [620, 70, 1.8], [1080, 110, 1.6], [1480, 80, 1.5]].map(([x, y, s]) => (
            <ellipse key={x} cx={x} cy={y} rx={190 * s} ry={42 * s} />
          ))}
        </g>
      )}

      <path d="M0 560 170 390 280 470 450 320 640 510 790 400 960 530 1130 350 1330 500 1450 410 1600 520V900H0Z" fill={sky.hills[0]} />
      {white && <path d="M170 390 220 427 190 440 165 420 130 432ZM450 320 520 390 480 410 450 380 415 412 385 380ZM1130 350 1195 400 1160 425 1130 395 1098 420 1068 395ZM790 400 835 430 800 446 770 428 745 436Z" fill="#fff" opacity=".75" />}
      <path d="M0 640Q200 520 420 600T860 580 1250 600 1600 560V900H0Z" fill={sky.hills[1]} />
      <ellipse cx="800" cy="650" rx="1000" ry="46" fill="#fff" opacity=".2" filter={url("haze")} />
      <g>
        {Array.from({ length: 26 }, (_, i) => (
          <Pine key={i} x={i * 66 - 20 + pick(i) * 30} y={690 + pick(i + 50) * 22} size={0.9 + pick(i + 90) * 0.7} colour={sky.hills[2]} snow={white} />
        ))}
      </g>
      <path d="M0 730Q260 670 560 710T1120 700 1600 720V900H0Z" fill={url("ground")} />
    </g>
  );
}
