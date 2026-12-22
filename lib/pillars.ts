import type { PillarId } from "@/data/types";

/**
 * Chart colours per pillar, taken only from the Reli palette (docs/COLOR-LOCK.md).
 * Stacked segments are separated by a white rule, so neighbours stay distinct.
 */
export const PILLAR_COLORS: Record<PillarId, string> = {
  tea: "#0b7a3b",
  oversight: "#ffc20e",
  justice: "#22272a",
  education: "#8c5a3c",
  water: "#0b4f2e",
  devolution: "#5b625e",
};
