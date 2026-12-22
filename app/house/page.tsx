import type { Metadata } from "next";
import House from "@/components/house/house";

export const metadata: Metadata = {
  title: "Dream house",
  description: "A little fantasy house in the snow, with a study, a kitchen, a music room and an attic full of stars.",
};

export default function HousePage() {
  return <House />;
}
