export const COMPOSITION_IDS = Object.freeze({
  quoteReel: "QuoteReel",
} as const);

export const STILL_IDS = Object.freeze({
  editorial: "EditorialStill",
  technical: "TechnicalStill",
} as const);

export const COMPOSITION_SPECS = Object.freeze({
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 240,
} as const);

export const DIRECTIONS = Object.freeze(["editorial", "technical"] as const);

export type Direction = (typeof DIRECTIONS)[number];

export type QuoteReelProps = Readonly<{
  quote: string;
  attribution: string;
  direction: Direction;
}>;

export const DEFAULT_PROPS: QuoteReelProps = Object.freeze({
  quote: "Make the first version small enough to teach you something.",
  attribution: "Quote Reels Pipeline",
  direction: "editorial",
});
