import type { PillarId } from "@/data/types";

/**
 * Chart colours per pillar, taken only from the Ngao palette (docs/COLOR-LOCK.md).
 * Chosen so neighbours in the stack (PILLARS order) differ strongly in lightness
 * as well as hue, and separated by a white rule; the legend and the pillar filter
 * name every series, so the chart never relies on colour alone.
 */
export const PILLAR_COLORS: Record<PillarId, string> = {
  tea: "#0b7a3b", // green
  oversight: "#ffc20e", // yellow
  justice: "#141a16", // ink
  education: "#b23a2e", // bead red
  water: "#e3e8e1", // rule (light)
  devolution: "#4f5b53", // muted
};
