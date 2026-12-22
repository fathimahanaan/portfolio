export type Outfit = "wine" | "pink" | "peach" | "butter" | "green" | "aqua" | "blue" | "lavender";
export type Mood = Outfit | "rainbow";

export const outfits: Outfit[] = ["wine", "pink", "peach", "butter", "green", "aqua", "blue", "lavender"];

export const moods: { id: Mood; label: string; swatch: string; says: string }[] = [
  { id: "wine", label: "Wine red", swatch: "#9c2846", says: "Bold red." },
  { id: "pink", label: "Pink", swatch: "#f7a8c4", says: "Soft pink." },
  { id: "peach", label: "Peach", swatch: "#ffb48a", says: "Warm peach." },
  { id: "butter", label: "Yellow", swatch: "#ffd86b", says: "Hello, sunshine!" },
  { id: "green", label: "Green", swatch: "#8fd4ae", says: "Fresh as a leaf!" },
  { id: "aqua", label: "Aqua", swatch: "#7ed3cb", says: "Splash!" },
  { id: "blue", label: "Blue", swatch: "#93b7f5", says: "Head in the clouds!" },
  { id: "lavender", label: "Lavender", swatch: "#b7a0f0", says: "Calm lavender." },
  { id: "rainbow", label: "Rainbow", swatch: "conic-gradient(#f7a8c4,#ffd86b,#8fd4ae,#93b7f5,#b7a0f0,#f7a8c4)", says: "All the colours!" },
];
