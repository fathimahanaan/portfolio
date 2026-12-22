import type { ReactNode } from "react";

export type GameProps = { onWin: () => void; hoodie: string };

export const shuffle = <T,>(list: T[]) =>
  list
    .map((value) => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map((item) => item.value);

/** The line at the top of a game that says what to do, with dots for how far you are. */
export function Hint({ children, done, of }: { children: ReactNode; done: number; of: number }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 top-1 z-10 mx-auto grid w-fit max-w-[92%] justify-items-center gap-2 rounded-3xl bg-[#fffaf2f2] px-5 py-3 text-center text-[17px] font-bold leading-snug text-[#352b47] shadow-xl sm:text-xl">
      <p role="status">{children}</p>
      <div role="img" aria-label={`${done} of ${of}`} className="flex flex-wrap justify-center gap-1.5">
        {Array.from({ length: of }, (_, i) => (
          <i key={i} className={`size-3 rounded-full border-2 border-[#352b47] transition-colors ${i < done ? "bg-[#ffd047]" : "bg-white"}`} />
        ))}
      </div>
    </div>
  );
}
