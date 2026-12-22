import type { PillarId } from "@/data/types";

/**
 * Chart colours per pillar, taken only from the Reli palette (docs/COLOR-LOCK.md).
 * Chosen so neighbours in the stack (PILLARS order) differ strongly in lightness
 * as well as hue, and separated by a white rule; the legend and the pillar filter
 * name every series, so the chart never relies on colour alone.
 */
export const PILLAR_COLORS: Record<PillarId, string> = {
  tea: "#0b7a3b", // green
  oversight: "#ffc20e", // yellow
  justice: "#22272a", // iron
  education: "#8c5a3c", // brick
  water: "#ece6d6", // rule (light)
  devolution: "#5b625e", // muted
};
