/** Turns **stars** into bold words. */
export default function Rich({ children }: { children: string }) {
  return children.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}
