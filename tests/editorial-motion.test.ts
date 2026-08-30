import {describe, expect, test} from "bun:test";
import {getEditorialMotion} from "../src/motion/editorial-motion";

describe("editorial motion", () => {
  test("starts from an already legible paper field", () => {
    expect(getEditorialMotion(0)).toEqual({
      headerOpacity: 0,
      accentWidth: 0,
      quoteReveal: 0,
      quoteOffsetY: 32,
      sweepY: 462,
      sweepOpacity: 0,
      footerOpacity: 0,
      footerRuleWidth: 0,
    });
  });

  test("resolves the authored typesetting reveal at fixed frames", () => {
    expect(getEditorialMotion(24).headerOpacity).toBe(1);
    expect(getEditorialMotion(30).accentWidth).toBe(126);

    const revealed = getEditorialMotion(84);
    expect(revealed.quoteReveal).toBe(1);
    expect(revealed.quoteOffsetY).toBe(0);
    expect(revealed.sweepY).toBe(974);

    const settled = getEditorialMotion(118);
    expect(settled.sweepOpacity).toBe(0);
    expect(settled.footerOpacity).toBe(1);
    expect(settled.footerRuleWidth).toBe(80);
  });

  test("clamps before frame zero and holds deterministically through frame 239", () => {
    expect(getEditorialMotion(-1)).toEqual(getEditorialMotion(0));
    expect(getEditorialMotion(239)).toEqual(getEditorialMotion(10_000));
    expect(getEditorialMotion(239)).toEqual(getEditorialMotion(239));
  });
});
