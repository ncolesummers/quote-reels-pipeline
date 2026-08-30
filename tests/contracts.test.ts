import {describe, expect, test} from "bun:test";
import {
  COMPOSITION_IDS,
  COMPOSITION_SPECS,
  DEFAULT_PROPS,
  DIRECTIONS,
  STILL_IDS,
} from "../src/contracts";

describe("quote reel contracts", () => {
  test("exposes one motion composition and two still IDs", () => {
    expect(COMPOSITION_IDS).toEqual({quoteReel: "QuoteReel"});
    expect(STILL_IDS).toEqual({
      editorial: "EditorialStill",
      technical: "TechnicalStill",
    });
  });

  test("locks the vertical eight-second render contract", () => {
    expect(COMPOSITION_SPECS).toEqual({
      width: 1080,
      height: 1920,
      fps: 30,
      durationInFrames: 240,
    });
    expect(COMPOSITION_SPECS.durationInFrames / COMPOSITION_SPECS.fps).toBe(8);
  });

  test("locks the exact spike content", () => {
    expect(DEFAULT_PROPS.quote).toBe(
      "Make the first version small enough to teach you something.",
    );
    expect(DEFAULT_PROPS.attribution).toBe("Quote Reels Pipeline");
  });

  test("keeps deterministic defaults and exactly two directions", () => {
    expect(DIRECTIONS).toEqual(["editorial", "technical"]);
    expect(DEFAULT_PROPS).toEqual({
      quote: "Make the first version small enough to teach you something.",
      attribution: "Quote Reels Pipeline",
      direction: "editorial",
    });
    expect(Object.isFrozen(DEFAULT_PROPS)).toBe(true);
    expect(Object.isFrozen(DIRECTIONS)).toBe(true);
  });
});
