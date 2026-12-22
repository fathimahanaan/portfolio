import type { Sky } from "./skies";
import { Books, Fire, Glow, Plant, RoomWindow, Shell, StringLights } from "./furniture";

export type RoomId = "study" | "bedroom" | "kitchen" | "music" | "attic";
export const rooms: { id: RoomId; label: string; says: string }[] = [
  { id: "study", label: "Study", says: "Let's study together. One small step at a time." },
  { id: "bedroom", label: "Bedroom", says: "One more line of code, then I'll sleep." },
  { id: "kitchen", label: "Kitchen", says: "Let's make hot chocolate!" },
  { id: "music", label: "Music room", says: "What shall we listen to?" },
  { id: "attic", label: "Attic", says: "Shh... can you join the stars?" },
];

/** Her bedroom. The gadgets are switched on by the code she runs. */
function Bedroom({ sky, gadgets, asleep }: { sky: Sky; gadgets: string[]; asleep?: boolean }) {
  const lights = gadgets.includes("lights");
  const s = { stroke: "#352b47", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
  return (
    <Shell wall={["#5b5a9c", "#8f82bd"]} floor={["#9a6f6a", "#5a3d50"]} panel="#4a4788">
      <RoomWindow sky={sky} x={560} y={56} w={480} h={330} />
      <g>
        {/* blueprint and shelf */}
        <rect x="90" y="110" width="250" height="180" rx="6" fill="#3f6fc4" stroke="#f7f1ff" strokeWidth="10" />
        <g fill="none" stroke="#dbe8ff" strokeWidth="4" strokeLinejoin="round">
          <path d="M215 134c26 24 32 52 26 92h-52c-6-40 0-68 26-92ZM189 204l-22 34h28M241 204l22 34h-28M206 240l9 24 9-24" />
          <circle cx="215" cy="180" r="13" /><path d="M118 140h36M118 156h24M276 252h36M288 236h24" />
        </g>
        <rect x="400" y="250" width="112" height="14" rx="4" fill="#7a5140" />
        <Books x={408} y={250} width={90} seed={4} />
      </g>
      <g>
        {/* coding desk */}
        <path d="M1260 560h320v20h-320ZM1280 580h18v150h-18ZM1540 580h18v150h-18Z" fill="#7a4c35" />
        {[[1282, 380, 170], [1462, 400, 110]].map(([x, y, w], m) => (
          <g key={x}>
            <path d={`M${x + w / 2 - 8} ${y + 100}h16v60h-16ZM${x + w / 2 - 34} 548h68v12h-68Z`} fill="#352b47" />
            <rect x={x} y={y} width={w} height="120" rx="8" fill="#191a3d" stroke="#352b47" strokeWidth="7" />
            {!asleep && [0, 1, 2, 3, 4].map((i) => <rect key={i} className="twinkle" style={{ animationDelay: `${-i * 0.7 - m}s` }} x={x + 14 + (i % 3) * 12} y={y + 18 + i * 18} width={w * (0.3 + ((i * 37 + m * 20) % 34) / 100)} height="8" rx="4" fill={["#7fe0b0", "#ffd769", "#8fb6f5", "#ff9fc0", "#7fe0b0"][i]} />)}
          </g>
        ))}
        {!asleep && <Glow x={1390} y={440} r={190} colour="#8fb6f5" strength={0.45} />}
        <path d="M1310 548h110v10h-110Z" fill="#d9d3e6" />
        <path d="M1330 300h210v12h-210Z" fill="#7a5140" />
        <Books x={1336} y={300} width={110} seed={9} />
        <Plant x={1500} y={300} size={0.5} />
      </g>
      <g>
        {/* rocket */}
        <g className={gadgets.includes("rocket") ? "launch" : ""}>
          {gadgets.includes("rocket") && <path className="flame" d="M446 706q12 80 24 100 12-20 24-100Z" fill="#ffb347" />}
          <path d="M470 520c36 34 44 78 36 156h-72c-8-78 0-122 36-156Z" fill="#fff6ee" {...s} />
          <path d="M470 520c18 17 29 36 34 58h-68c5-22 16-41 34-58Z" fill="#f0719a" {...s} />
          <path d="M434 630l-28 56h30ZM506 630l28 56h-30Z" fill="#8f7be0" {...s} />
          <path d="M446 676h48l6 22h-60Z" fill="#8a94a8" {...s} /><circle cx="470" cy="614" r="15" fill="#8fb6f5" {...s} />
        </g>
        {/* bed: headboard and pillow */}
        <path d="M540 780V470q0-60 60-60 60-54 200-54t200 54q60 0 60 60v310Z" fill="#b97f8f" {...s} />
        <path d="M568 780V486q0-46 48-46 56-50 184-50t184 50q48 0 48 46v294Z" fill="#d9a3b0" />
        <path d="M596 620q-26-90 40-96 160-22 328 0 66 6 40 96-10 60-204 60T596 620Z" fill="#fffaf5" {...s} />
        {/* robot on the bedside table */}
        <path d="M1080 650h130v18h-130ZM1092 668h106v104h-106Z" fill="#8f5d42" /><circle cx="1145" cy="716" r="7" fill="#ffd98a" />
        <g className={gadgets.includes("robot") ? "robot" : ""}>
          <path d="M1112 594h66v50h-66Z" fill="#8fd6d0" {...s} /><path d="M1122 644v6M1168 644v6" {...s} strokeWidth="9" />
          <path d="M1112 606l-20 20M1178 606l20 20" fill="none" {...s} strokeWidth="8" />
          <path d="M1145 536v-20" {...s} /><circle cx="1145" cy="512" r="8" fill={gadgets.includes("robot") ? "#ffd047" : "#f0719a"} {...s} />
          <rect x="1104" y="536" width="82" height="56" rx="16" fill="#c4efe9" {...s} />
          {gadgets.includes("robot") ? <path d="M1120 564q8-12 16 0M1154 564q8-12 16 0M1134 576q11 9 22 0" fill="none" {...s} /> : <><circle cx="1128" cy="562" r="6" fill="#352b47" /><circle cx="1162" cy="562" r="6" fill="#352b47" /><path d="M1137 577h16" {...s} /></>}
          <path d="M1145 632l-14-13c-6-8 6-16 14-7 8-9 20-1 14 7Z" fill="#f0719a" />
        </g>
      </g>
      <StringLights y={26} lit={lights && !asleep} />
      {lights && !asleep && [420, 800, 1180].map((x) => <Glow key={x} x={x} y={120} r={260} colour="#ffd769" strength={0.4} />)}
    </Shell>
  );
}

/** What is behind her in each room. */
export function RoomBack({ room, sky, gadgets = [], asleep }: { room: RoomId; sky: Sky; gadgets?: string[]; asleep?: boolean }) {
  if (room === "bedroom") return <Bedroom sky={sky} gadgets={gadgets} asleep={asleep} />;

  if (room === "study")
    return (
      <Shell wall={["#3f5f63", "#587d7c"]} floor={["#a9744f", "#6f452d"]} panel="#35514f">
        <RoomWindow sky={sky} x={510} y={92} w={580} h={440} />
        <g>
          <rect x="60" y="120" width="380" height="600" rx="10" fill="#7a4c35" />
          <rect x="78" y="138" width="344" height="566" fill="#4c2d20" />
          {[270, 410, 550, 690].map((y, i) => (
            <g key={y}>
              <Books x={86} y={y} width={i % 2 ? 340 : 270} seed={i + 2} />
              <rect x="70" y={y} width="360" height="14" fill="#8f5d42" />
            </g>
          ))}
          <Plant x={390} y={218} size={0.56} />
          <g transform="translate(388 508)">
            <circle r="30" fill="#6d8fd8" />
            <path d="M-22-12q14-14 26-4t14 18-30 12-10-26" fill="#8fc7a8" />
            <path d="M-20 34h40l-6-10h-28Z" fill="#c99a5b" />
          </g>
        </g>
        <g>
          <path d="M1190 260h320v460h-320Z" fill="#b98d78" />
          <path d="M1190 330h70M1290 330h90M1410 330h100M1190 390h40M1470 390h40M1190 460h40M1470 460h40M1190 530h40M1470 530h40M1190 600h40M1470 600h40" stroke="#8d6552" strokeWidth="5" />
          <path d="M1250 720V500a100 90 0 0 1 200 0v220Z" fill="#2b1a18" />
          <path d="M1160 236h380v34h-380Z" fill="#7a4c35" />
          <Fire x={1350} y={700} />
          <rect x="1196" y="150" width="70" height="86" rx="4" fill="#f0d9b8" stroke="#7a4c35" strokeWidth="7" />
          <path d="m1206 226 18-28 14 16 10-12 10 24Z" fill="#6d8fd8" />
          <circle cx="1350" cy="186" r="42" fill="#fbf1e2" stroke="#7a4c35" strokeWidth="8" />
          <path d="M1350 186v-26M1350 186l17 10" stroke="#352b47" strokeWidth="5" strokeLinecap="round" />
          <path d="M1440 236v-46h16v46ZM1476 236v-30h16v30Z" fill="#fff5e4" />
          {sky.dark && (
            <>
              <Glow x={1448} y={180} r={60} />
              <Glow x={1484} y={196} r={50} />
            </>
          )}
          <path d="M1448 188q-7-10 0-20 7 10 0 20ZM1484 204q-7-10 0-20 7 10 0 20Z" fill="#ffb84d" />
        </g>
        <StringLights y={24} lit={sky.dark} />
      </Shell>
    );

  if (room === "kitchen")
    return (
      <Shell wall={["#f3d9bd", "#e9bf9b"]} floor={["#c98f72", "#8d5743"]}>
        <g opacity=".5">
          {Array.from({ length: 60 }, (_, i) => (
            <rect key={i} x={(i % 20) * 80 + 3} y={450 + Math.floor(i / 20) * 80 + 3} width="74" height="74" rx="5" fill={(i + Math.floor(i / 20)) % 2 ? "#fff8ee" : "#bcd8d6"} />
          ))}
        </g>
        <RoomWindow sky={sky} x={560} y={84} w={480} h={380} />
        <g>
          {[190, 340].map((y, s) => (
            <g key={y}>
              {Array.from({ length: 5 }, (_, i) => (
                <g key={i} transform={`translate(${98 + i * 82} ${y})`}>
                  <rect x="-26" y="-74" width="52" height="74" rx="10" fill="#e8f3f5" opacity=".9" />
                  <rect x="-22" y={-20 - ((i * 17 + s * 9) % 40)} width="44" height={18 + ((i * 17 + s * 9) % 40)} rx="6" fill={["#7a4c35", "#f0d9b8", "#e58fb0", "#e9b96a", "#8fc7a8"][(i + s) % 5]} />
                  <rect x="-24" y="-86" width="48" height="14" rx="5" fill="#a87358" />
                </g>
              ))}
              <rect x="50" y={y} width="430" height="16" rx="4" fill="#8f5d42" />
            </g>
          ))}
        </g>
        <g>
          <path d="M1130 90h420" stroke="#4a352b" strokeWidth="9" strokeLinecap="round" />
          {[1180, 1270, 1360, 1450, 1520].map((x, i) => (
            <g key={x} transform={`translate(${x} 92)`}>
              <path d="M0 0v34" stroke="#4a352b" strokeWidth="5" />
              {i % 2 ? (
                <path d="M-14 34h28l-4 44q-10 10-20 0Z" fill="#6f9c6d" />
              ) : (
                <>
                  <path d="M-5 30h10v66H-5Z" fill="#6b4636" />
                  <circle cy="122" r="32" fill="#8a94a8" />
                  <circle cy="122" r="23" fill="#6f788c" />
                </>
              )}
            </g>
          ))}
          <path d="M1190 400h330v320h-330Z" fill="#5d7f8f" />
          <path d="M1190 400h330v24h-330Z" fill="#3d5866" />
          <rect x="1230" y="490" width="250" height="180" rx="14" fill="#2b3a44" />
          <rect x="1246" y="506" width="218" height="148" rx="10" fill="#ff9d4d" opacity=".55" />
          <Glow x={1355} y={580} r={150} colour="#ff9d4d" strength={0.4} />
          <path d="M1240 458h230" stroke="#cdd9de" strokeWidth="9" strokeLinecap="round" />
          <path d="M1290 400v-62h130v62q-65 22-130 0Z" fill="#e58fb0" />
          <path d="M1278 336h154v14h-154Z" fill="#c9698f" />
          <g className="steam-up" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".6">
            <path d="M1325 316q-16-22 0-44t0-44" />
            <path d="M1385 316q-16-22 0-44t0-44" />
          </g>
        </g>
        <StringLights y={18} lit={sky.dark} />
      </Shell>
    );

  if (room === "music")
    return (
      <Shell wall={["#4b3a72", "#7a5a96"]} floor={["#7a5470", "#3f2a4a"]} panel="#3d2f5f">
        <RoomWindow sky={sky} x={530} y={96} w={540} h={420} />
        <g>
          <rect x="70" y="420" width="370" height="290" rx="14" fill="#6b4636" />
          <rect x="90" y="560" width="330" height="134" fill="#3f2a22" />
          {Array.from({ length: 24 }, (_, i) => (
            <rect key={i} x={96 + i * 13.500} y={576} width="10" height="118" fill={["#e58fb0", "#6d8fd8", "#f0d9b8", "#a68be0", "#8fc7a8"][i % 5]} />
          ))}
          <rect x="110" y="386" width="250" height="40" rx="8" fill="#a87358" />
          <g transform="translate(212 380)">
            <ellipse rx="92" ry="22" fill="#1d1826" />
            <g className="record">
              <ellipse rx="60" ry="14" fill="none" stroke="#4b4258" strokeWidth="2" />
              <ellipse rx="26" ry="7" fill="#e58fb0" />
            </g>
          </g>
          <path d="M338 330v46l-52 6" fill="none" stroke="#d9d3e6" strokeWidth="7" strokeLinecap="round" />
          {[[92, "#f7a8c4"], [212, "#93b7f5"], [332, "#ffd257"]].map(([x, c], i) => (
            <g key={x}>
              <rect x={x} y={130 + (i % 2) * 22} width="100" height="138" rx="5" fill="#f7f1ff" />
              <rect x={Number(x) + 9} y={139 + (i % 2) * 22} width="82" height="96" fill={String(c)} />
              <circle cx={Number(x) + 50} cy={187 + (i % 2) * 22} r="24" fill="#fff" opacity=".75" />
            </g>
          ))}
        </g>
        <g>
          {[1180, 1390].map((x) => (
            <g key={x}>
              <rect x={x} y="380" width="150" height="330" rx="14" fill="#2b2238" />
              <circle cx={x + 75} cy="460" r="38" fill="#4b4258" />
              <circle cx={x + 75} cy="460" r="16" fill="#8f7bb8" />
              <g className="beat" style={{ transformOrigin: `${x + 75}px 600px` }}>
                <circle cx={x + 75} cy="600" r="60" fill="#4b4258" />
                <circle cx={x + 75} cy="600" r="26" fill="#a68be0" />
              </g>
            </g>
          ))}
          <g transform="translate(1360 250)">
            <Glow x={0} y={0} r={190} colour="#ff8ac0" strength={0.5} />
            <path d="M0 62C-104-8-54-88 0-40 54-88 104-8 0 62Z" fill="none" stroke="#ffb7d6" strokeWidth="13" strokeLinejoin="round" />
            <path d="M0 62C-104-8-54-88 0-40 54-88 104-8 0 62Z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
          </g>
          <Plant x={1110} y={664} size={1.1} />
        </g>
        <StringLights y={22} lit />
      </Shell>
    );

  return (
    <Shell wall={["#2c3163", "#4d4f8c"]} floor={["#8a5f56", "#4b3240"]}>
      <path d="M0 0H1600V60L1290 0H310L0 210ZM0 210 310 0H0ZM1600 210 1290 0H1600Z" fill="#6b4636" opacity=".55" />
      <path d="M0 230 340 0M1600 230 1260 0M0 420 0 230M560 0V40M1040 0V40" stroke="#7a5140" strokeWidth="26" />
      <RoomWindow sky={sky} x={500} y={50} w={600} h={560} round />
      <g>
        <path d="M150 720 246 470M330 720 246 470M246 720V470" stroke="#8f6049" strokeWidth="14" strokeLinecap="round" />
        <g transform="translate(246 460) rotate(-32)">
          <rect x="-150" y="-30" width="210" height="56" rx="12" fill="#d9b06a" />
          <rect x="60" y="-38" width="100" height="72" rx="12" fill="#f0cf92" />
          <rect x="-186" y="-20" width="42" height="36" rx="8" fill="#8f6049" />
        </g>
      </g>
      <g>
        <rect x="1200" y="540" width="320" height="180" rx="12" fill="#6b4636" />
        <path d="M1220 630h280" stroke="#4a2f25" strokeWidth="6" />
        <circle cx="1360" cy="586" r="8" fill="#ffd98a" />
        <circle cx="1360" cy="676" r="8" fill="#ffd98a" />
        <Books x={1216} y={540} width={150} seed={6} />
        <g transform="translate(1450 540)">
          <Glow x={0} y={-80} r={180} />
          <path d="M-6-40h12v40H-6Z" fill="#c99a5b" />
          <path d="M-52-40h104l-26-74h-52Z" fill="#ffe3a6" />
          <path d="M-30 0h60v-8h-60Z" fill="#c99a5b" />
        </g>
      </g>
      <StringLights y={40} lit />
    </Shell>
  );
}

/** What is in front of her: a desk, a counter, a table or a pile of blankets. */
export function RoomFront({ room, stack }: { room: RoomId; stack: number }) {
  if (room === "study")
    return (
      <g>
        <path d="M300 776h1000l80 124H220Z" fill="#8f5d42" />
        <path d="M300 776h1000l14 18H286Z" fill="#b97f5c" />
        {Array.from({ length: Math.min(stack, 8) }, (_, i) => (
          <rect key={i} x={1140 - (i % 2) * 8} y={758 - i * 20} width="96" height="18" rx="4" fill={["#e58fb0", "#6d8fd8", "#e9b96a", "#8fc7a8"][i % 4]} stroke="#352b47" strokeWidth="3" />
        ))}
      </g>
    );
  if (room === "bedroom")
    return (
      <g>
        <path d="M470 900V790Q520 742 640 772T900 762 1130 790V900Z" fill="#6d8fe0" />
        <path d="M470 900V840Q560 800 700 826T960 816 1130 842V900Z" fill="#4b66b8" />
        {[520, 640, 760, 880, 1000, 1090].map((x, i) => (
          <path key={x} d="M0-14 4-4 15-3 7 4 9 15 0 9-9 15-7 4-15-3-4-4Z" transform={`translate(${x} ${848 + (i % 2) * 24})`} fill="#ffe3a6" />
        ))}
      </g>
    );
  if (room === "kitchen")
    return (
      <g>
        <path d="M250 712h1100v36H250Z" fill="#fff3e2" />
        <path d="M250 738h1100v10H250Z" fill="#000" opacity=".12" />
        <path d="M274 748h1052v152H274Z" fill="#7fb0ad" />
        {[300, 560, 820, 1080].map((x) => (
          <g key={x}>
            <rect x={x} y="768" width="224" height="132" rx="10" fill="#6c9d9a" />
            <circle cx={x + 200} cy="826" r="8" fill="#ffd98a" />
          </g>
        ))}
        <g transform="translate(1090 712)">
          <path d="M-70-8h140q-6 22-70 22T-70-8Z" fill="#fff" />
          {[-40, -14, 12, 38].map((x) => (
            <g key={x}>
              <circle cx={x} cy={-22} r="19" fill="#d79a5b" />
              <circle cx={x - 5} cy={-27} r="3.500" fill="#5b3526" />
              <circle cx={x + 6} cy={-18} r="3.500" fill="#5b3526" />
            </g>
          ))}
        </g>
      </g>
    );
  if (room === "music")
    return (
      <g>
        <path d="M280 716h1040v34H280Z" fill="#a87358" />
        <path d="M300 750h1000v150H300Z" fill="#6b4636" />
        <path d="M280 740h1040v10H280Z" fill="#000" opacity=".18" />
        <g transform="translate(1080 676)">
          <path d="M-58 40V24a58 54 0 0 1 116 0v16" fill="none" stroke="#352b47" strokeWidth="13" strokeLinecap="round" />
          <rect x="-72" y="8" width="26" height="42" rx="12" fill="#93b7f5" stroke="#352b47" strokeWidth="4" />
          <rect x="46" y="8" width="26" height="42" rx="12" fill="#93b7f5" stroke="#352b47" strokeWidth="4" />
        </g>
        {Array.from({ length: 30 }, (_, i) => (
          <rect key={i} x={330 + i * 32} y="772" width="29" height="100" rx="4" fill="#fdf8ff" stroke="#352b47" strokeWidth="2" />
        ))}
        {Array.from({ length: 29 }, (_, i) => ([0, 1, 3, 4, 5].includes(i % 7) ? <rect key={i} x={351 + i * 32} y="772" width="19" height="62" rx="3" fill="#2b2238" /> : null))}
      </g>
    );
  return (
    <g>
      <path d="M180 900Q220 740 480 772T900 760 1300 776 1430 900Z" fill="#e58fb0" />
      <path d="M260 900Q360 800 620 826T1080 812 1360 900Z" fill="#c9698f" />
      {[330, 480, 640, 800, 960, 1120, 1270].map((x, i) => (
        <path key={x} d="M0-14 4-4 15-3 7 4 9 15 0 9-9 15-7 4-15-3-4-4Z" transform={`translate(${x} ${846 + (i % 2) * 26})`} fill="#ffe3a6" />
      ))}
    </g>
  );
}
