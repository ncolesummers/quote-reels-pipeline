import {mkdir, stat} from "node:fs/promises";
import {dirname, resolve} from "node:path";
import {metrics, SpanStatusCode, trace} from "@opentelemetry/api";
import {
  ConsoleMetricExporter,
  MeterProvider,
  PeriodicExportingMetricReader,
} from "@opentelemetry/sdk-metrics";
import {
  ConsoleSpanExporter,
  NodeTracerProvider,
  SimpleSpanProcessor,
} from "@opentelemetry/sdk-trace-node";
import {bundle} from "@remotion/bundler";
import {getCompositions, renderMedia} from "@remotion/renderer";
import {COMPOSITION_IDS, DEFAULT_PROPS} from "../src/contracts";
import {
  assertNonEmptyOutput,
  assertRenderComposition,
  structuredRenderLog,
} from "./render-contract";

const outputLocation = resolve("out/quote-reel.mp4");

const tracerProvider = new NodeTracerProvider({
  spanProcessors: [new SimpleSpanProcessor(new ConsoleSpanExporter())],
});
tracerProvider.register();

const meterProvider = new MeterProvider({
  readers: [
    new PeriodicExportingMetricReader({
      exporter: new ConsoleMetricExporter(),
      exportIntervalMillis: 60_000,
    }),
  ],
});
metrics.setGlobalMeterProvider(meterProvider);

const tracer = trace.getTracer("quote-reels-remotion-spike", "0.1.0");
const meter = metrics.getMeter("quote-reels-remotion-spike", "0.1.0");
const renderAttempts = meter.createCounter("quote_reel.render.attempts", {
  description: "Number of local QuoteReel render attempts",
});
const renderErrors = meter.createCounter("quote_reel.render.errors", {
  description: "Number of failed local QuoteReel render attempts",
});
const renderDuration = meter.createHistogram("quote_reel.render.duration", {
  description: "Duration of local QuoteReel renders",
  unit: "ms",
});

const render = async () => {
  await tracer.startActiveSpan("quote_reel.render", async (span) => {
    const startedAt = process.hrtime.bigint();
    const attributes = {"video.composition.id": COMPOSITION_IDS.quoteReel};
    renderAttempts.add(1, attributes);
    span.setAttributes(attributes);

    try {
      await mkdir(dirname(outputLocation), {recursive: true});
      const serveUrl = await bundle({entryPoint: resolve("src/index.ts")});
      const compositions = await getCompositions({
        serveUrl,
        inputProps: DEFAULT_PROPS,
        logLevel: "warn",
      });
      const composition = assertRenderComposition(
        compositions.find(({id}) => id === COMPOSITION_IDS.quoteReel),
      );

      await renderMedia({
        composition,
        serveUrl,
        codec: "h264",
        pixelFormat: "yuv420p",
        imageFormat: "png",
        concurrency: 2,
        outputLocation,
        inputProps: DEFAULT_PROPS,
        logLevel: "warn",
      });

      const output = await stat(outputLocation);
      assertNonEmptyOutput(output.size);
      const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
      renderDuration.record(durationMs, {...attributes, status: "ok"});
      span.setAttributes({
        "video.output.bytes": output.size,
        "video.render.duration_ms": durationMs,
      });
      span.setStatus({code: SpanStatusCode.OK});

      const {traceId, spanId} = span.spanContext();
      console.log(
        structuredRenderLog({
          timestamp: new Date().toISOString(),
          level: "info",
          event: "render.completed",
          traceId,
          spanId,
          durationMs,
          outputBytes: output.size,
        }),
      );
    } catch (error) {
      const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
      const message = error instanceof Error ? error.message : String(error);
      renderErrors.add(1, attributes);
      renderDuration.record(durationMs, {...attributes, status: "error"});
      span.recordException(error instanceof Error ? error : new Error(message));
      span.setStatus({code: SpanStatusCode.ERROR, message});

      const {traceId, spanId} = span.spanContext();
      console.error(
        structuredRenderLog({
          timestamp: new Date().toISOString(),
          level: "error",
          event: "render.failed",
          traceId,
          spanId,
          durationMs,
          error: message,
        }),
      );
      throw error;
    } finally {
      span.end();
    }
  });
};

try {
  await render();
} catch {
  process.exitCode = 1;
} finally {
  await Promise.all([tracerProvider.shutdown(), meterProvider.shutdown()]);
}
