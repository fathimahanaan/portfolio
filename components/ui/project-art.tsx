import type { JSX } from "react";

// The little animated drawings for each project. Their movement lives in app/art.css.
const art: Record<string, { background: string; drawing: JSX.Element }> = {
  hea: {
    background: "#fbd5e1",
    drawing: (
      <svg viewBox="0 0 400 290" aria-hidden="true">
      <g>
      <circle className="bb" style={{ "--k": "0" } as React.CSSProperties} cx="50" cy="250" r="18" fill="#f7a8c4" opacity=".55"/>
      <circle className="bb" style={{ "--k": "2" } as React.CSSProperties} cx="352" cy="256" r="24" fill="#c9b8f7" opacity=".6"/>
      <circle className="bb" style={{ "--k": "4" } as React.CSSProperties} cx="200" cy="264" r="14" fill="#f7a8c4" opacity=".6"/>
      <circle className="bb" style={{ "--k": "3" } as React.CSSProperties} cx="118" cy="268" r="11" fill="#9dbaf0" opacity=".55"/>
      <circle className="bb" style={{ "--k": "1" } as React.CSSProperties} cx="288" cy="262" r="15" fill="#fbc9da"/>
      </g>
      <path d="M46 278V46a14 14 0 0 1 14-14h280a14 14 0 0 1 14 14v232M26 280h42M332 280h42" fill="none" stroke="#352b47" strokeWidth="8" strokeLinecap="round"/>
      <g className="bag">
      <path d="M112 34v18l-26 14M112 52l26 14" fill="none" stroke="#352b47" strokeWidth="4" strokeLinecap="round"/>
      <path d="M90 66q22 16 44 0l8 26-12 6-2 22 28 98q-44 18-88 0l28-98-2-22-12-6Z" fill="#f3a9c2"/>
      <path d="M96 118h32l1 9H95Z" fill="#b5407a"/>
      </g>
      <g className="bag" style={{ animationDelay: "-1.4s" } as React.CSSProperties}>
      <path d="M200 34v18l-26 14M200 52l26 14" fill="none" stroke="#352b47" strokeWidth="4" strokeLinecap="round"/>
      <path d="M176 66q24 22 48 0l28 20-14 28-14-8v78h-48v-78l-14 8-14-28Z" fill="#fff"/>
      <path d="M200 78v106" stroke="#d9cdf6" strokeWidth="3"/>
      <g fill="#9dbaf0">
      <circle cx="207" cy="100" r="3.500"/>
      <circle cx="207" cy="124" r="3.500"/>
      <circle cx="207" cy="148" r="3.500"/>
      </g>
      </g>
      <g className="bag" style={{ animationDelay: "-2.3s" } as React.CSSProperties}>
      <path d="M290 34v18l-26 14M290 52l26 14" fill="none" stroke="#352b47" strokeWidth="4" strokeLinecap="round"/>
      <path d="M268 66q22 16 44 0l6 40q-4 8-8 16l24 112q-44 16-88 0l24-112q-4-8-8-16Z" fill="#b7a0f0"/>
      <path d="M262 176q28 12 56 0l4 20q-32 13-64 0Z" fill="#d9cdf6"/>
      </g>
      </svg>
    ),
  },
  konikkara: {
    background: "#f8e6cf",
    drawing: (
      <svg viewBox="0 0 400 290" aria-hidden="true">
      <g transform="translate(112 72)"><path className="sp" d="M0-14c1 8 6 13 14 14-8 1-13 6-14 14-1-8-6-13-14-14 8-1 13-6 14-14Z" fill="#fff" stroke="#352b47" strokeWidth="3" strokeLinejoin="round"/></g>
      <g transform="translate(300 64)"><path className="sp" style={{ animationDelay: "-2s" }} d="M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" fill="#ffd769" stroke="#352b47" strokeWidth="3" strokeLinejoin="round"/></g>
      <g transform="translate(336 142)"><path className="sp" style={{ animationDelay: "-4s" }} d="M0-8c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Z" fill="#fff" stroke="#352b47" strokeWidth="2.5" strokeLinejoin="round"/></g>
      {/* the stand */}
      <ellipse cx="200" cy="266" rx="58" ry="11" fill="#352b4722"/>
      <path d="M194 214h12v44h-12Z" fill="#c9a27a"/>
      <path d="M150 260h100" stroke="#352b47" strokeWidth="8" strokeLinecap="round"/>
      <path d="M182 58h36v62q60 10 66 94H116q6-84 66-94Z" fill="#fffaf3" stroke="#352b47" strokeWidth="6" strokeLinejoin="round"/>
      <ellipse cx="200" cy="58" rx="18" ry="6" fill="#f0e2d0" stroke="#352b47" strokeWidth="5"/>
      {/* the gold necklace */}
      <path d="M172 116q28 56 56 0" fill="none" stroke="#d99a2b" strokeWidth="9" strokeDasharray="0 11" strokeLinecap="round"/>
      <path d="M180 122q20 36 40 0" fill="none" stroke="#f2c25a" strokeWidth="7" strokeDasharray="0 9" strokeLinecap="round"/>
      <g className="bag">
      <path d="M200 156v8" stroke="#d99a2b" strokeWidth="4" strokeLinecap="round"/>
      <path d="M200 164l15 18-15 24-15-24Z" fill="#f3a9c2" stroke="#352b47" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M200 164v42M185 182h30" stroke="#fff" strokeWidth="2" opacity=".7"/>
      </g>
      {/* a ring */}
      <circle cx="82" cy="236" r="24" fill="none" stroke="#352b47" strokeWidth="14"/>
      <circle cx="82" cy="236" r="24" fill="none" stroke="#f2c25a" strokeWidth="8"/>
      <path d="M68 206l14-16 14 16-14 12Z" fill="#9dbaf0" stroke="#352b47" strokeWidth="4" strokeLinejoin="round"/>
      {/* bangles */}
      <ellipse cx="318" cy="246" rx="42" ry="13" fill="none" stroke="#352b47" strokeWidth="13"/>
      <ellipse cx="318" cy="246" rx="42" ry="13" fill="none" stroke="#d99a2b" strokeWidth="7"/>
      <ellipse cx="318" cy="228" rx="42" ry="13" fill="none" stroke="#352b47" strokeWidth="13"/>
      <ellipse cx="318" cy="228" rx="42" ry="13" fill="none" stroke="#f2c25a" strokeWidth="7"/>
      </svg>
    ),
  },
  marketing: {
    background: "#e2d8fa",
    drawing: (
      <svg viewBox="0 0 400 290" aria-hidden="true" fontFamily="inherit" fontWeight="600">
      <rect x="30" y="18" width="340" height="54" rx="27" fill="#fff"/>
      <path className="sp" d="m62 28 5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#b5407a"/>
      <text x="92" y="52" fontSize="19" fill="#352b47">A post for my bakery</text>
      <g className="b1">
      <rect x="30" y="94" width="104" height="172" rx="18" fill="#fff"/>
      <rect x="40" y="104" width="84" height="84" rx="12" fill="#fbd5e1"/>
      <path d="M58 150h48l-7 26H65Z" fill="#9dbaf0"/>
      <path d="M54 150q0-22 28-24 28 2 28 24Z" fill="#fff"/>
      <circle cx="82" cy="124" r="6" fill="#b5407a"/>
      </g>
      <g className="b2" style={{ transformOrigin: "50% 100%" } as React.CSSProperties}>
      <rect x="148" y="94" width="104" height="172" rx="18" fill="#fff"/>
      <rect x="158" y="104" width="84" height="84" rx="12" fill="#d3eddd"/>
      <circle cx="200" cy="147" r="27" fill="#e9b97a"/>
      <circle cx="200" cy="147" r="10" fill="#d3eddd"/>
      <path d="M175 140q10-20 25-20t25 20q-6 8-12 0-7 8-13 0-6 8-13 0-6 8-12 0Z" fill="#f3a9c2"/>
      </g>
      <g className="b3" style={{ transformOrigin: "100% 100%" } as React.CSSProperties}>
      <rect x="266" y="94" width="104" height="172" rx="18" fill="#fff"/>
      <rect x="276" y="104" width="84" height="84" rx="12" fill="#d3e2fb"/>
      <path d="M286 156q2-24 32-24t32 24q-10 8-18-4-8 6-14 6t-14-6q-8 12-18 4Z" fill="#e0a865"/>
      </g>
      <g fill="#e2d8fa">
      <rect x="42" y="200" width="72" height="9" rx="4"/>
      <rect x="42" y="217" width="50" height="9" rx="4"/>
      <rect x="160" y="200" width="72" height="9" rx="4"/>
      <rect x="160" y="217" width="58" height="9" rx="4"/>
      <rect x="278" y="200" width="72" height="9" rx="4"/>
      <rect x="278" y="217" width="44" height="9" rx="4"/>
      </g>
      <g fill="#f3a9c2">
      <path d="M52 254c-13-10-10-19-4-19 3 0 4 2 4 4 0-2 1-4 4-4 6 0 9 9-4 19ZM170 254c-13-10-10-19-4-19 3 0 4 2 4 4 0-2 1-4 4-4 6 0 9 9-4 19ZM288 254c-13-10-10-19-4-19 3 0 4 2 4 4 0-2 1-4 4-4 6 0 9 9-4 19Z"/>
      </g>
      </svg>
    ),
  },
  carbon: {
    background: "#d3e2fb",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true">
      <rect className="gb" style={{ "--k": "0" } as React.CSSProperties} x="34" y="90" width="21" height="96" rx="7" fill="#4b5fae"/>
      <rect className="gb" style={{ "--k": "1" } as React.CSSProperties} x="64" y="114" width="21" height="72" rx="7" fill="#4b5fae"/>
      <rect className="gb" style={{ "--k": "2" } as React.CSSProperties} x="94" y="68" width="21" height="118" rx="7" fill="#4b5fae"/>
      <rect className="gb" style={{ "--k": "3" } as React.CSSProperties} x="124" y="102" width="21" height="84" rx="7" fill="#4b5fae"/>
      <rect className="gb" style={{ "--k": "4" } as React.CSSProperties} x="154" y="52" width="21" height="134" rx="7" fill="#4b5fae"/>
      <rect className="gb" style={{ "--k": "5" } as React.CSSProperties} x="184" y="94" width="21" height="92" rx="7" fill="#d9649a"/>
      <rect className="gb" style={{ "--k": "6" } as React.CSSProperties} x="214" y="82" width="21" height="104" rx="7" fill="#d9649a"/>
      <rect className="gb" style={{ "--k": "7" } as React.CSSProperties} x="244" y="106" width="21" height="80" rx="7" fill="#d9649a"/>
      <rect className="gb" style={{ "--k": "8" } as React.CSSProperties} x="274" y="88" width="21" height="98" rx="7" fill="#d9649a"/>
      <rect className="gb" style={{ "--k": "9" } as React.CSSProperties} x="304" y="116" width="21" height="70" rx="7" fill="#d9649a"/>
      </svg>
    ),
  },
  cloud: {
    background: "#d3eddd",
    drawing: (
      <svg className="up" viewBox="0 0 400 270" aria-hidden="true">
      <path d="M96 150a48 48 0 0 1 14-92 74 74 0 0 1 138-10 54 54 0 0 1 60 102Z" fill="#fff"/>
      <path d="M230 150a112 112 0 0 0 18-102 54 54 0 0 1 60 102Z" fill="#e2ebfa"/>
      <g className="f1">
      <rect x="78" y="194" width="66" height="54" rx="12" fill="#f3a9c2"/>
      <path d="m86 238 17-20 12 12 8-8 13 16Z" fill="#fff"/>
      </g>
      <g className="f2">
      <rect x="167" y="194" width="66" height="54" rx="12" fill="#352b47"/>
      <path d="m192 208 20 13-20 13Z" fill="#fff"/>
      </g>
      <g className="f3">
      <rect x="256" y="194" width="66" height="54" rx="12" fill="#4b5fae"/>
      <path d="M283 234v-25l18-4v24" fill="none" stroke="#fff" strokeWidth="4"/>
      <circle cx="279" cy="234" r="5" fill="#fff"/>
      <circle cx="297" cy="229" r="5" fill="#fff"/>
      </g>
      </svg>
    ),
  },
  food: {
    background: "#ffe2d0",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true">
      <g transform="translate(34 18) scale(1.45)">
      <rect width="80" height="80" rx="16" fill="#fff"/>
      <path d="M16 38a24 20 0 0 1 48 0Z" fill="#d99a5b"/>
      <path d="M14 40h52l-5 6-7-3-7 5-8-5-8 5-8-5Z" fill="#7fa46a"/>
      <rect x="15" y="47" width="50" height="8" rx="4" fill="#6a3f30"/>
      <path d="M16 57h48q0 9-9 9H25q-9 0-9-9Z" fill="#d99a5b"/>
      </g>
      <g transform="translate(210 18) scale(1.45)">
      <rect width="80" height="80" rx="16" fill="#fff"/>
      <path d="M14 24q26-16 52 0L40 70Z" fill="#efc45c"/>
      <path d="M12 25q28-20 56 0l-4 6q-24-15-48 0Z" fill="#c9803f"/>
      <circle cx="33" cy="36" r="5" fill="#d9626e"/>
      <circle cx="47" cy="39" r="5" fill="#d9626e"/>
      <circle cx="40" cy="53" r="5" fill="#d9626e"/>
      </g>
      <rect x="34" y="158" width="292" height="30" rx="15" fill="#fff"/>
      <rect className="fb" x="34" y="158" width="257" height="30" rx="15" fill="#c2487f"/>
      <text x="276" y="179" fontSize="17" fontWeight="700" fill="#fff" textAnchor="end">88%</text>
      </svg>
    ),
  },
  recipe: {
    background: "#fff0bf",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true">
      <g>
      <rect x="34" y="44" width="86" height="120" rx="16" fill="#fff"/>
      <rect x="137" y="44" width="86" height="120" rx="16" fill="#fff"/>
      <rect x="240" y="44" width="86" height="120" rx="16" fill="#fff"/>
      <path d="M54 108h46v16q0 6-6 6H60q-6 0-6-6Z" fill="#a87bd0"/>
      <path d="M50 98q0-10 10-10h34q10 0 10 10v8q-6 10-12 0-6 14-14 0-8 12-16 0-8 10-12 0Z" fill="#f3a9c2"/>
      <circle cx="180" cy="98" r="26" fill="#9dd9b6"/>
      <circle cx="180" cy="98" r="17" fill="#d3eddd"/>
      <path d="M172 98q8-14 16 0-8 14-16 0Z" fill="#5fae82"/>
      <path d="M262 88h42l-6 36h-30Z" fill="#9dbaf0"/>
      <path d="M262 88q21-24 42 0Z" fill="#fff3c9"/>
      <g fill="#e2d8fa">
      <rect x="48" y="142" width="58" height="8" rx="4"/>
      <rect x="151" y="142" width="58" height="8" rx="4"/>
      <rect x="254" y="142" width="58" height="8" rx="4"/>
      </g>
      </g>
      <g className="lens">
      <circle cx="74" cy="98" r="36" fill="#ffffff55" stroke="#352b47" strokeWidth="8"/>
      <path d="m100 125 24 26" stroke="#352b47" strokeWidth="12" strokeLinecap="round"/>
      </g>
      </svg>
    ),
  },
  elearning: {
    background: "#cfefeb",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true">
      <rect x="62" y="30" width="236" height="146" rx="14" fill="#352b47"/>
      <rect x="73" y="41" width="214" height="124" rx="6" fill="#fff"/>
      <path d="M36 176h288l-12 14H48Z" fill="#8f7fc4"/>
      <rect x="85" y="53" width="96" height="100" rx="10" fill="#d3e2fb"/>
      <path d="M96 153q4-32 37-32t37 32Z" fill="#9dbaf0"/>
      <circle cx="133" cy="95" r="21" fill="#ffe0cc"/>
      <path d="M110 98q-4-32 23-32t23 32q-8-16-23-16t-23 16Z" fill="#5a4a78"/>
      <rect x="197" y="56" width="76" height="12" rx="6" fill="#fbd5e1"/>
      <rect x="197" y="78" width="54" height="12" rx="6" fill="#d3eddd"/>
      <rect x="197" y="100" width="68" height="12" rx="6" fill="#d3e2fb"/>
      <rect x="197" y="128" width="76" height="24" rx="12" fill="#4b5fae"/>
      </svg>
    ),
  },
  chat: {
    background: "#d3e2fb",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true">
      <g className="b1">
      <path d="M40 38h150a18 18 0 0 1 18 18v16a18 18 0 0 1-18 18H64l-24 16Z" fill="#fff"/>
      <rect x="62" y="58" width="112" height="11" rx="5" fill="#d3e2fb"/>
      </g>
      <g className="b2">
      <path d="M320 84H168a18 18 0 0 0-18 18v14a18 18 0 0 0 18 18h128l24 16Z" fill="#f3a9c2"/>
      <rect x="172" y="103" width="104" height="11" rx="5" fill="#fff"/>
      </g>
      <g className="b3">
      <path d="M40 140h96a18 18 0 0 1 18 18v10a18 18 0 0 1-18 18H64l-24 14Z" fill="#fff"/>
      <circle cx="74" cy="163" r="6" fill="#9dbaf0"/>
      <circle cx="97" cy="163" r="6" fill="#b7a0f0"/>
      <circle cx="120" cy="163" r="6" fill="#8fd4ae"/>
      </g>
      </svg>
    ),
  },
  llm: {
    background: "#d3eddd",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true" fontFamily="inherit" fontWeight="600" textAnchor="middle">
      <g className="tk" style={{ "--k": "0" } as React.CSSProperties}>
      <rect x="30" y="68" width="76" height="52" rx="14" fill="#fff"/>
      <text x="68" y="102" fontSize="24" fill="#352b47">I</text>
      </g>
      <g className="tk" style={{ "--k": "1" } as React.CSSProperties}>
      <rect x="114" y="68" width="96" height="52" rx="14" fill="#f3a9c2"/>
      <text x="162" y="102" fontSize="24" fill="#352b47">build</text>
      </g>
      <g className="tk" style={{ "--k": "2" } as React.CSSProperties}>
      <rect x="218" y="68" width="112" height="52" rx="14" fill="#c9b8f7"/>
      <text x="274" y="102" fontSize="24" fill="#352b47">things</text>
      </g>
      <g fontSize="19" fill="#2f6b4b">
      <path d="M68 126v18M162 126v18M274 126v18" stroke="#7dbf99" strokeWidth="3" strokeDasharray="4 5"/>
      <text x="68" y="168">40</text>
      <text x="162" y="168">1382</text>
      <text x="274" y="168">1243</text>
      </g>
      </svg>
    ),
  },
  total11: {
    background: "#e2d8fa",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true" fontFamily="inherit" fontWeight="700" fontSize="30">
      <g className="k1">
      <rect x="138" y="42" width="86" height="122" rx="12" fill="#9dbaf0"/>
      <rect x="146" y="50" width="70" height="106" rx="7" fill="none" stroke="#fff" strokeWidth="4"/>
      <circle cx="181" cy="103" r="16" fill="#fff"/>
      </g>
      <g className="k2">
      <rect x="138" y="42" width="86" height="122" rx="12" fill="#fff"/>
      <text x="149" y="76" fill="#b5407a">8</text>
      <path d="M181 126c-26-20-20-38-8-38 5 0 8 4 8 7 0-3 3-7 8-7 12 0 18 18-8 38Z" fill="#f3a9c2"/>
      </g>
      <g className="k3">
      <rect x="138" y="42" width="86" height="122" rx="12" fill="#fff"/>
      <text x="149" y="76" fill="#352b47">3</text>
      <path d="m181 88 18 22-18 22-18-22Z" fill="#8fd4ae"/>
      </g>
      </svg>
    ),
  },
  shop: {
    background: "#ffe2d0",
    drawing: (
      <svg viewBox="0 0 360 210" aria-hidden="true">
      <g className="it" style={{ "--k": "0" } as React.CSSProperties}>
      <rect x="146" y="46" width="30" height="30" rx="8" fill="#9dbaf0"/>
      </g>
      <g className="it" style={{ "--k": "1" } as React.CSSProperties}>
      <circle cx="194" cy="60" r="16" fill="#8fd4ae"/>
      </g>
      <g className="it" style={{ "--k": "2" } as React.CSSProperties}>
      <path d="m178 42 7 13 15 2-11 10 3 15-14-7-13 7 2-15-10-10 14-2Z" fill="#b7a0f0"/>
      </g>
      <g className="bag">
      <path d="M150 104V88a30 30 0 0 1 60 0v16" fill="none" stroke="#352b47" strokeWidth="8"/>
      <path d="M118 98h124l10 92a10 10 0 0 1-10 11H118a10 10 0 0 1-10-11Z" fill="#fff"/>
      <path d="M206 98h36l10 92a10 10 0 0 1-10 11h-28Z" fill="#f0eafc"/>
      <path d="M180 172c-26-20-20-38-8-38 5 0 8 4 8 7 0-3 3-7 8-7 12 0 18 18-8 38Z" fill="#f3a9c2"/>
      </g>
      </svg>
    ),
  },
};

export default art;
