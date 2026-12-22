"use client";

import Link from "next/link";
import Cottage from "@/components/house/cottage";
import Outside from "@/components/house/outside";
import { skies } from "@/components/house/skies";
import Weather from "@/components/house/weather";

/** The way from the home page to the dream house. */
export default function HouseCard() {
  return (
    <section id="house" className="relative h-[420px] overflow-hidden text-white md:h-[480px]">
      <svg viewBox="0 150 1600 680" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
        <Outside sky={skies[0]} />
        <g className="md:[transform:translateX(270px)]">
          <Cottage snow dark open={false} />
        </g>
      </svg>
      <div className="absolute inset-0 overflow-hidden">
        <Weather kind="snow" width={1600} height={480} amount={0.7} />
      </div>
      <div className="gutter absolute inset-0 flex flex-col items-start justify-end bg-linear-to-t from-[#14153be6] via-[#14153b66] to-transparent pb-9">
        <h2 className="font-brush text-[clamp(48px,8vw,84px)] leading-none [text-shadow:0_3px_16px_#14153b]">My dream house</h2>
        <p className="mb-5 mt-2 max-w-[52ch] text-[17px]">Come in from the snow. Study with me, code in the bedroom, make hot chocolate or play magic games.</p>
        <div className="flex flex-wrap gap-3">
        <Link href="/house" className="inline-flex min-h-[54px] items-center rounded-2xl bg-[#ffd769] px-7 text-lg font-bold text-[#352b47] transition-transform hover:-translate-y-0.5">
          Visit the house
        </Link>
          <Link href="/house/play" className="inline-flex min-h-[54px] items-center rounded-2xl border-2 border-white/80 bg-[#14153b80] px-6 text-lg font-bold hover:bg-[#14153bcc]">
            Play magic games
          </Link>
        </div>
      </div>
    </section>
  );
}
