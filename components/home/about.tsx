"use client";

import Image from "next/image";
import { useSite } from "@/components/site-provider";
import Rich from "@/components/ui/rich";
import { about, lists, story } from "@/data/site";

const icons = {
  heart: <path d="M12 21C-3 10 3 2 8 3c2 0 4 2 4 4 0-2 2-4 4-4 5-1 11 7-4 18Z" fill="currentColor" />,
  bulb: (
    <>
      <path d="M12 2a7 7 0 0 0-4 13v3h8v-3a7 7 0 0 0-4-13Z" fill="currentColor" />
      <path d="M8.500 20h7M10 22.500h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  skate: (
    <>
      <path d="M2 8c2 4 4 5 6 5h9c2 0 4-1 5-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="8" cy="18" r="3" fill="currentColor" />
      <circle cx="16" cy="18" r="3" fill="currentColor" />
    </>
  ),
};

export default function About() {
  const { outfit } = useSite();
  // On phones the heading comes first and the picture sits under it. From md up the picture floats beside the text.
  return (
    <section id="about" className="gutter relative overflow-clip py-20 max-md:flex max-md:flex-col">
      <div className="relative mx-auto mb-6 grid aspect-[1/.92] w-full max-w-[360px] origin-[50%_90%] animate-nod place-items-center overflow-hidden rounded-[32px] border-5 border-card bg-linear-150 from-m1 to-m3 p-3.5 shadow-xl md:float-right md:mb-5 md:ml-10 in-data-[mood=wine]:bg-radial in-data-[mood=wine]:from-[#ff2e63] in-data-[mood=wine]:via-[#8f1034] in-data-[mood=wine]:to-[#3a0a1c]">
        <Image
          src={`/images/ok-${outfit}.webp`}
          alt="The anime girl in her hoodie, resting her head on her arm beside her laptop"
          width={836}
          height={656}
          className="w-full"
        />
        <p className="absolute left-4 top-4 -rotate-6 rounded-[18px] rounded-br-[4px] bg-card px-4 pb-1 pt-1.5 font-brush text-[28px] leading-tight text-c1 shadow-lg sm:left-5 sm:top-5 sm:text-[32px]">
          I&apos;m ok
        </p>
      </div>

      <h2 className="mb-4 text-[clamp(24px,3vw,30px)] font-bold leading-tight text-c1 max-md:order-first max-md:mb-5">About me</h2>
      {about.map((text) => (
        <p key={text} className="mb-4 max-w-[78ch]">
          <Rich>{text}</Rich>
        </p>
      ))}

      <div className="mb-14 mt-7 grid gap-7 md:mt-11 md:grid-cols-3">
        {lists.map((list) => (
          <div key={list.title}>
            <h3 className="mb-3 flex items-center gap-3 text-lg font-bold">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 flex-none" style={{ color: list.colour }}>
                {icons[list.icon]}
              </svg>
              {list.title}
            </h3>
            <ul className="list-disc pl-5" style={{ "--dot": list.colour } as React.CSSProperties}>
              {list.items.map((item) => (
                <li key={item} className="marker:text-(--dot)">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-[clamp(24px,3vw,30px)] font-bold leading-tight text-c2">My story</h2>
      <ul>
        {story.map((step) => (
          <li key={step.when} className="grid py-1.5 md:grid-cols-[150px_minmax(0,1fr)] md:gap-4">
            <span className="text-soft">{step.when}</span>
            <span>
              <Rich>{step.what}</Rich>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
