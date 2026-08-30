export type EditorialMotion = Readonly<{
  headerOpacity: number;
  accentWidth: number;
  quoteReveal: number;
  quoteOffsetY: number;
  sweepY: number;
  sweepOpacity: number;
  footerOpacity: number;
  footerRuleWidth: number;
}>;

const progress = (frame: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (Math.max(0, frame) - start) / (end - start)));

const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;

export const EDITORIAL_QUOTE_MEASURE_HEIGHT = 544;

export const getEditorialMotion = (frame: number): EditorialMotion => {
  const header = easeOutCubic(progress(frame, 0, 24));
  const accent = easeOutCubic(progress(frame, 0, 30));
  const quote = easeOutCubic(progress(frame, 24, 84));
  const quoteOffsetY = 32 * (1 - quote);
  const footer = easeOutCubic(progress(frame, 88, 118));
  const sweepExit = progress(frame, 84, 100);

  return {
    headerOpacity: header,
    accentWidth: 126 * accent,
    quoteReveal: quote,
    quoteOffsetY,
    sweepY: 430 + EDITORIAL_QUOTE_MEASURE_HEIGHT * quote + quoteOffsetY,
    sweepOpacity: quote === 0 ? 0 : 1 - sweepExit,
    footerOpacity: footer,
    footerRuleWidth: 80 * footer,
  };
};

export const SETTLED_EDITORIAL_MOTION = Object.freeze(getEditorialMotion(239));
