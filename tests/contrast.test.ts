import {describe, expect, test} from "bun:test";
import {TECHNICAL_PALETTE} from "../src/stills/technical-palette";

const channel = (value: number) => {
  const normalized = value / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const value = Number.parseInt(hex.slice(1), 16);
  return (
    0.2126 * channel((value >> 16) & 255) +
    0.7152 * channel((value >> 8) & 255) +
    0.0722 * channel(value & 255)
  );
};

const contrast = (first: string, second: string) => {
  const [light, dark] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  );
  return (light + 0.05) / (dark + 0.05);
};

describe("technical still contrast", () => {
  test("keeps every text pair above WCAG AA body-text contrast", () => {
    expect(
      contrast(TECHNICAL_PALETTE.paper, TECHNICAL_PALETTE.ink),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(TECHNICAL_PALETTE.lime, TECHNICAL_PALETTE.ink),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(TECHNICAL_PALETTE.coral, TECHNICAL_PALETTE.ink),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
