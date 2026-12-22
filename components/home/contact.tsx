"use client";

import { useSite } from "@/components/site-provider";
import CopyEmail from "@/components/ui/copy-email";
import { HeadphonesArt } from "@/components/ui/drawings";
import { site } from "@/data/site";
import { Star } from "./game";

export default function Contact() {
  const { still, toggleStill } = useSite();
  return (
    <>
      <section
        id="contact"
        className="scene gutter relative grid items-center gap-10 overflow-clip bg-linear-120 from-m4 via-m2 to-m3 py-20 text-ink md:grid-cols-[minmax(0,1fr)_330px]"
      >
        <Star level={5} className="right-[calc(var(--gutter)+8px)] top-6" />
        <div>
          <h2 className="-rotate-4 -skew-x-12 font-brush text-[clamp(70px,10vw,116px)] leading-[0.9] text-c1 [-webkit-text-stroke:2px_var(--c1)] [word-spacing:-0.12em]">
            Get in touch
          </h2>
          <p className="mb-6 mt-5 max-w-[78ch] text-[19px]">{site.contact}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={`mailto:${site.email}`} className="break-words text-[clamp(19px,2.6vw,28px)] font-bold underline underline-offset-5">
              {site.email}
            </a>
            <CopyEmail />
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6">
            {site.links.map((link) => (
              <a key={link.label} href={link.href} className="inline-flex min-h-11 items-center font-bold underline underline-offset-5">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <button type="button" aria-pressed={still} onClick={toggleStill} className="w-60 p-2 font-semibold active:scale-95 md:w-full">
          <HeadphonesArt className="mb-3 w-full" />
          {still ? "Paused. Tap to play again" : "Pause the animations"}
        </button>
      </section>
      <footer className="gutter flex flex-wrap items-center justify-between gap-x-6 bg-lav py-4 font-semibold">
        <span>Romanticising life, one line of code at a time.</span>
        <a href="#top" className="inline-flex min-h-11 items-center underline underline-offset-5">
          Back to top
        </a>
      </footer>
    </>
  );
}
