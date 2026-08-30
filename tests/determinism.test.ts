import {describe, expect, test} from "bun:test";

const deterministicSources = [
  "../src/QuoteReel.tsx",
  "../src/editorial/EditorialLayout.tsx",
  "../src/motion/editorial-motion.ts",
];

describe("composition determinism", () => {
  test("uses no wall-clock time or unseeded randomness", async () => {
    for (const relativePath of deterministicSources) {
      const source = await Bun.file(new URL(relativePath, import.meta.url)).text();
      expect(source).not.toMatch(/Date\.|performance\.|Math\.random|crypto\.randomUUID/);
    }
  });
});
