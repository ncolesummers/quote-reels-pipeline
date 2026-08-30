import {describe, expect, test} from "bun:test";
import {
  assertNonEmptyOutput,
  assertRenderComposition,
  structuredRenderLog,
} from "../scripts/render-contract";

const validComposition = {
  id: "QuoteReel",
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 240,
};

describe("render smoke contract", () => {
  test("fails closed when composition discovery is absent or drifts", () => {
    expect(() => assertRenderComposition(undefined)).toThrow(
      "QuoteReel composition was not discovered",
    );
    expect(() =>
      assertRenderComposition({...validComposition, fps: 24}),
    ).toThrow("QuoteReel render contract drifted");
    expect(assertRenderComposition(validComposition)).toEqual(validComposition);
  });

  test("fails closed when the MP4 is empty", () => {
    expect(() => assertNonEmptyOutput(0)).toThrow("Rendered MP4 is empty");
    expect(() => assertNonEmptyOutput(1024)).not.toThrow();
  });

  test("formats contextual completion logs with trace and span IDs", () => {
    expect(
      JSON.parse(
        structuredRenderLog({
          timestamp: "2026-08-29T18:00:00.000Z",
          level: "info",
          event: "render.completed",
          traceId: "trace-123",
          spanId: "span-456",
          durationMs: 12.5,
          outputBytes: 4096,
        }),
      ),
    ).toEqual({
      timestamp: "2026-08-29T18:00:00.000Z",
      level: "info",
      event: "render.completed",
      trace_id: "trace-123",
      span_id: "span-456",
      composition_id: "QuoteReel",
      duration_ms: 12.5,
      output_bytes: 4096,
    });
  });
});
