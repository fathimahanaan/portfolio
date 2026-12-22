/** The green window frame used in hacker mode. */
export function Window({ title, status, className = "", children }: { title: string; status?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`border-2 border-neon bg-card shadow-[0_0_70px_#2ee87a40] ${className}`}>
      <div className="flex justify-between gap-3 bg-neon px-3.5 py-1 text-sm font-bold text-night">
        <span>{title}</span>
        {status && <span>{status}</span>}
      </div>
      {children}
    </div>
  );
}
