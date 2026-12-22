type ArtProps = { className?: string };

export function LampArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 92 150" aria-hidden="true">
    <path className="cone" d="M22 136-70 480H162L70 136Z" fill="#fff3c9" opacity=".1" style={{ fillOpacity: ".13" } as React.CSSProperties}/>
    <path d="M46 0v82" stroke="#6c6280" strokeWidth="4"/>
    <path d="M38 78h16l22 48a8 8 0 0 1-7 11H23a8 8 0 0 1-7-11Z" fill="#b7a0f0"/>
    <path d="M54 78l22 48a8 8 0 0 1-7 11H54Z" fill="#9a80de"/>
    <path d="M33 137h26a13 11 0 0 1-26 0Z" fill="#ffe9a8"/>
    </svg>
  );
}

export function StarArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
    <path d="m24 3 6.300 13.200 14.500 1.900L34.200 28.200 36.900 42.600 24 35.600 11.100 42.600 13.800 28.200 3.200 18.100l14.500-1.900Z" fill="#ffd769" stroke="#e0a42c" strokeWidth="3" strokeLinejoin="round"/>
    <circle cx="19" cy="23" r="2.300" fill="#352b47"/>
    <circle cx="29" cy="23" r="2.300" fill="#352b47"/>
    <path d="M20 28q4 4 8 0" fill="none" stroke="#352b47" strokeWidth="2.200" strokeLinecap="round"/>
    </svg>
  );
}

export function BoxArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 270 210" aria-hidden="true">
    <ellipse cx="135" cy="203" rx="118" ry="9" fill="#352b4722"/>
    <path d="M28 82h214v106a14 14 0 0 1-14 14H42a14 14 0 0 1-14-14Z" fill="#f7b3cb"/>
    <path d="M186 82h56v106a14 14 0 0 1-14 14h-42Z" fill="#ee9dba"/>
    <path d="M118 82h34v120h-34Z" fill="#b7a0f0"/>
    <path d="M34 82h202l-10 14H44Z" fill="#c9698f" opacity=".55"/>
    <g className="lid">
    <path d="M135 34c-14-34-58-34-56-8 1 14 30 14 56 8Zm0 0c14-34 58-34 56-8-1 14-30 14-56 8Z" fill="#b7a0f0"/>
    <path d="M135 34c-12-18-38-24-40-10 0 8 22 12 40 10Zm0 0c12-18 38-24 40-10 0 8-22 12-40 10Z" fill="#9a80de"/>
    <rect x="16" y="34" width="238" height="50" rx="14" fill="#fbc9da"/>
    <path d="M190 34h50a14 14 0 0 1 14 14v22a14 14 0 0 1-14 14h-50Z" fill="#f5b2ca"/>
    <rect x="114" y="34" width="42" height="50" fill="#c5b2f6"/>
    </g>
    </svg>
  );
}

export function DatabaseArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 120 124" aria-hidden="true">
    <path d="M8 22v80c0 11 23 20 52 20s52-9 52-20V22Z" fill="#9dbaf0"/>
    <path d="M78 40c20-3 34-10 34-18v80c0 9-14 16-34 19Z" fill="#7f9ed4"/>
    <path d="M8 50c0 11 23 20 52 20s52-9 52-20M8 77c0 11 23 20 52 20s52-9 52-20" fill="none" stroke="#fff" strokeWidth="5"/>
    <ellipse cx="60" cy="22" rx="52" ry="19" fill="#d3e2fb"/>
    </svg>
  );
}

export function HeadphonesArt({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 200 150" aria-hidden="true">
    <path d="M34 92V78a66 62 0 0 1 132 0v14" fill="none" stroke="#16255c" strokeWidth="20" strokeLinecap="round"/>
    <path d="M34 92V78a66 62 0 0 1 132 0v14" fill="none" stroke="#b7a0f0" strokeWidth="11" strokeLinecap="round"/>
    <path d="M62 38a54 50 0 0 1 40-14" fill="none" stroke="#e6dcfb" strokeWidth="4" strokeLinecap="round"/>
    <g stroke="#16255c" strokeWidth="5">
    <rect x="42" y="78" width="26" height="62" rx="12" fill="#fff"/>
    <rect x="132" y="78" width="26" height="62" rx="12" fill="#fff"/>
    <rect x="16" y="82" width="34" height="54" rx="15" fill="#93b7f5"/>
    <rect x="150" y="82" width="34" height="54" rx="15" fill="#93b7f5"/>
    </g>
    <path d="M26 98v16M174 98v16" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}

export function BugArt({ color }: { color: string }) {
  return (
    <svg className="size-full overflow-visible" viewBox="0 0 60 60" aria-hidden="true">
    <g className="lgs" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" fill="none">
    <path d="M12 22 4 16M10 34H1M13 45l-8 7M48 22l8-6M50 34h9M47 45l8 7M25 12l-5-9M35 12l5-9"/>
    </g>
    <ellipse cx="30" cy="35" rx="19" ry="21" fill={color}/>
    <path d="M30 16v40" stroke="#352b47" strokeWidth="3"/>
    <path d="M15 22a16 14 0 0 1 30 0Z" fill="#352b47"/>
    <circle cx="24" cy="16" r="3" fill="#fff"/>
    <circle cx="36" cy="16" r="3" fill="#fff"/>
    <g fill="#ffffffb0">
    <circle cx="21" cy="34" r="4"/>
    <circle cx="39" cy="34" r="4"/>
    <circle cx="23" cy="46" r="3"/>
    <circle cx="37" cy="46" r="3"/>
    </g>
    </svg>
  );
}
