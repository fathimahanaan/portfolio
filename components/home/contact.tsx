"use client";

import { useSite } from "@/components/site-provider";
import CopyEmail from "@/components/ui/copy-email";
import { HeadphonesArt } from "@/components/ui/drawings";
import { site } from "@/data/site";

export default function Contact() {
  const { animating, calm, toggleAnimation } = useSite();
  return (
    <>
      <section
        id="contact"
        className="scene gutter relative grid items-center gap-10 overflow-clip bg-linear-120 from-m4 via-m2 to-m3 py-20 text-ink md:grid-cols-[minmax(0,1fr)_330px]"
      >
        <div>
          <h2 className="-rotate-4 -skew-x-12 font-brush text-[clamp(70px,10vw,116px)] leading-[0.9] text-c1 [-webkit-text-stroke:2px_var(--c1)] [word-spacing:-0.12em]">
            Get in touch
          </h2>
          <p className="mb-6 mt-5 max-w-[78ch] text-[19px]">{site.contact}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={`mailto:${site.email}`} className="break-words py-2.5 text-[clamp(19px,2.6vw,28px)] font-bold underline underline-offset-5">
              {site.email}
            </a>
            <CopyEmail />
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6">
            {site.links.map((link) => (
              <a key={link.label} href={link.href} className="group inline-flex min-h-11 items-center gap-2 font-bold">
                <span className="underline underline-offset-5 group-hover:text-rose">{link.label}</span>
                {"note" in link && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-0.5 text-xs font-bold text-c4 shadow-sm">
                    <span aria-hidden="true" className="size-2 animate-dot rounded-full bg-c4" />
                    {link.note}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
        <button type="button" disabled={calm} onClick={toggleAnimation} className="w-60 p-2 font-semibold active:scale-95 disabled:cursor-not-allowed md:w-full">
          <HeadphonesArt className="mb-3 w-full" />
          {calm ? "Reduced motion is on" : animating ? "Stop the animations" : "Start the animations"}
        </button>
      </section>
      <footer className="gutter flex flex-wrap items-center justify-between gap-x-6 bg-lav py-4 font-semibold">
        <span>A little art, a little science, a world of possibilities.</span>
        <a href="#top" className="inline-flex min-h-11 items-center underline underline-offset-5">
          Back to top
        </a>
      </footer>
    </>
  );
}
