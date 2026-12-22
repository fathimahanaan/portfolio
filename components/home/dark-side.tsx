"use client";

import Image from "next/image";
import { useSite } from "@/components/site-provider";

export default function DarkSide() {
  const { toggleLights } = useSite();
  return (
    <section className="gutter grid items-center gap-x-12 gap-y-6 bg-night py-16 text-white md:grid-cols-[minmax(0,1fr)_300px]">
      <div>
        <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.12] tracking-tight text-mist [text-shadow:3px_0_#0a8f4a]">
          Don&apos;t press this button
        </h2>
        <p className="mb-6 mt-3.5 max-w-[60ch] text-[17px]">
          I mean it. Something happens to this site when the lights go off, and I&apos;m not responsible for what you find.
        </p>
        <button
          type="button"
          onClick={toggleLights}
          className="min-h-[58px] w-full bg-neon px-7 text-lg font-bold text-night transition-shadow hover:shadow-[0_0_36px_#2ee87a99] md:w-auto"
        >
          Do not press
        </button>
      </div>
      <Image
        src="/images/ok-black.webp"
        alt="The girl in her black hood beside a glowing laptop"
        width={836}
        height={656}
        className="order-first w-60 drop-shadow-[0_0_26px_#2ee87a80] md:order-none md:w-full"
      />
    </section>
  );
}
