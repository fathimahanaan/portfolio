export type SkyId = "snow" | "day" | "rain" | "aurora";

export type Sky = {
  id: SkyId;
  label: string;
  dark: boolean;
  sky: [string, string, string];
  hills: [string, string, string];
  ground: string;
  /** Colour laid over the room, so the light inside matches the sky. */
  shade: string;
};

export const skies: Sky[] = [
  { id: "snow", label: "Snowy night", dark: true, sky: ["#10173f", "#2f3a7c", "#8f86c4"], hills: ["#5a62a0", "#3b4482", "#232b5c"], ground: "#e9eefc", shade: "#2a2f7c38" },
  { id: "day", label: "Sunny day", dark: false, sky: ["#5ea9ea", "#a5d5f7", "#fdf1d6"], hills: ["#a9cfd0", "#7fb894", "#4e9468"], ground: "#a8d38a", shade: "#fff3cf1f" },
  { id: "rain", label: "Rainy evening", dark: true, sky: ["#27384f", "#51697f", "#d59a7c"], hills: ["#5d7183", "#40566a", "#273a4c"], ground: "#5f7a6d", shade: "#33456a3d" },
  { id: "aurora", label: "Northern lights", dark: true, sky: ["#070b26", "#142350", "#2b5a78"], hills: ["#2c4a72", "#1d3259", "#101d3c"], ground: "#cfe0f5", shade: "#1a246042" },
];
