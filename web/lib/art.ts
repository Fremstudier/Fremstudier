// Illustrations made in code. They stand in for hand-painted artwork.
import art from "./art.json";

export const journey = ["sky", "land", "sea", "path"]
  .map((k) => art.journey[k as keyof typeof art.journey])
  .join("");

export const vignettes = art.vig;
