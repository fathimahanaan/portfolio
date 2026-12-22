"use client";

import { useRef, useState, type ReactNode } from "react";

export default function ShowMore({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    requestAnimationFrame(() => {
      if (next) list.current?.focus({ preventScroll: true });
      else button.current?.scrollIntoView({ block: "center" });
    });
  }

  return (
    <>
      <div id="more-projects" ref={list} tabIndex={-1} hidden={!open} className="outline-none">
        {children}
      </div>
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="more-projects"
        className="btn mt-6"
      >
        {open ? "See less" : `See ${count} more projects`}
      </button>
    </>
  );
}