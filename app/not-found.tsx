import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-5 bg-m2 p-6 text-center">
      <h1 className="text-[clamp(36px,6vw,62px)] font-bold leading-tight tracking-tight text-accent">This page isn&apos;t here</h1>
      <p>The link may be old, or there&apos;s a small typing mistake in it.</p>
      <Link href="/" className="btn">
        Go home
      </Link>
    </main>
  );
}
