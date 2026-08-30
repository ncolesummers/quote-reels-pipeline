import {COMPOSITION_IDS, COMPOSITION_SPECS} from "../src/contracts";

export type DiscoveredComposition = Readonly<{
  id: string;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
}>;

export const assertRenderComposition = <T extends DiscoveredComposition>(
  composition: T | undefined,
): T => {
  if (!composition) {
    throw new Error(`${COMPOSITION_IDS.quoteReel} composition was not discovered`);
  }

  const matchesContract =
    composition.id === COMPOSITION_IDS.quoteReel &&
    composition.width === COMPOSITION_SPECS.width &&
    composition.height === COMPOSITION_SPECS.height &&
    composition.fps === COMPOSITION_SPECS.fps &&
    composition.durationInFrames === COMPOSITION_SPECS.durationInFrames;

  if (!matchesContract) {
    throw new Error(`${COMPOSITION_IDS.quoteReel} render contract drifted`);
  }

  return composition;
};

export const assertNonEmptyOutput = (outputBytes: number) => {
  if (outputBytes <= 0) {
    throw new Error("Rendered MP4 is empty");
  }
};

type StructuredRenderLog = Readonly<{
  timestamp: string;
  level: "info" | "error";
  event: "render.completed" | "render.failed";
  traceId: string;
  spanId: string;
  durationMs: number;
  outputBytes?: number;
  error?: string;
}>;

export const structuredRenderLog = (log: StructuredRenderLog) =>
  JSON.stringify({
    timestamp: log.timestamp,
    level: log.level,
    event: log.event,
    trace_id: log.traceId,
    span_id: log.spanId,
    composition_id: COMPOSITION_IDS.quoteReel,
    duration_ms: log.durationMs,
    ...(log.outputBytes === undefined ? {} : {output_bytes: log.outputBytes}),
    ...(log.error === undefined ? {} : {error: log.error}),
  });
