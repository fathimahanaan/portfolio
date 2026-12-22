"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setLabel("Copied");
    } catch {
      setLabel("Select the address to copy");
    }
    setTimeout(() => setLabel("Copy email"), 2500);
  };
  return (
    <button type="button" onClick={copy} aria-live="polite" className="btn bg-card! text-ink!">
      {label}
    </button>
  );
}
