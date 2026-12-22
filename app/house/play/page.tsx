import type { Metadata } from "next";
import Playground from "@/components/house/play/playground";

export const metadata: Metadata = {
  title: "Magic playground",
  description: "Eight little fantasy games for children: code a dragon, fix a circuit, fly, mix potions, hatch an egg, match cards, copy a tune and play hide and seek.",
};

export default function PlayPage() {
  return <Playground />;
}
