import type { PrizeSegment } from "../types";

export const PRIZES: PrizeSegment[] = [
  { id: "stickers-a", label: "Stickers", type: "prize" },
  { id: "candy-a", label: "Candy", type: "prize" },
  { id: "protein-bar", label: "Protein Bar", type: "prize" },
  { id: "retry", label: "1 More Chance", type: "retry" },
  { id: "stickers-b", label: "Stickers", type: "prize" },
  { id: "candy-b", label: "Candy", type: "prize" },
  { id: "protein-bar", label: "Protein Bar", type: "prize" },
  { id: "candy-c", label: "Candy", type: "prize" },
  { id: "stickers-c", label: "Stickers", type: "prize" },
  { id: "bonus-quiz", label: "Bonus Quiz", type: "quiz" },
  { id: "merch", label: "2Gather Merch", type: "prize" },
];

export const FALLBACK_PRIZE: PrizeSegment = {
  id: "fallback-stickers",
  label: "Stickers",
  type: "prize",
};
