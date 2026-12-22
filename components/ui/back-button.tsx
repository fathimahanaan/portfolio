"use client";

import { useRouter } from "next/navigation";
import { useSite } from "@/components/site-provider";

/** Goes back to the last page. If the visitor came straight here, it goes home. */
export default function BackButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const router = useRouter();
  const { cameFromInside } = useSite();
  return (
    <button type="button" onClick={() => (cameFromInside() ? router.back() : router.push("/"))} className={className}>
      {children}
    </button>
  );
}
