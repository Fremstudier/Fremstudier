// Placeholder illustrations generated in code (handoff/illustrations). They stand
// in for the hand-painted artwork an illustrator will deliver later.
import art from "./art.json";

const GROUND_LAYERS = ["far", "mid", "near", "water", "fore"] as const;
export type Layer = "sky" | "birds" | (typeof GROUND_LAYERS)[number];

export const heroSky = art.hero.skyInner;
export const birds = art.birds;

// The ground layers share one cropped viewBox so they line up under the copy.
export const heroGround = GROUND_LAYERS.map((k) => ({
  key: k,
  svg: art.hero[k]
    .replace('class="ly"', `class="ly gl" data-ly="${k}"`)
    .replace('viewBox="0 0 1600 900"', 'viewBox="0 140 1600 760"'),
}));

export const journey = ["sky", "land", "sea", "path"]
  .map((k) => art.journey[k as keyof typeof art.journey])
  .join("");

export const vignettes = art.vig;
