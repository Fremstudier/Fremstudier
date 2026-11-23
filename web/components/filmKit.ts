import type { CSSProperties } from "react";

export const C = {
  deep: "#14402F", leaf: "#2F7A55", mint: "#BFC894", soft: "#DADDB9", tint: "#FBE8D3",
  sand: "#F1D7BB", ochre: "#D9A441", brick: "#B5523A", cream: "#F6EFE0", ink: "#1D1D1F", white: "#FFFFFF",
};
export const d = (i: number): CSSProperties => ({ ["--d" as string]: `${i * 90}ms` });
