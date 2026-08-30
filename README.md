# Quote Reels Remotion Spike

A deliberately narrow spike that proves a still-first, human-gated Remotion workflow for one fixed quote. It is not a reusable pipeline, user-facing CLI, or production architecture.

## Fixed content

> Make the first version small enough to teach you something.

Attribution: Quote Reels Pipeline

The repository contains two static directions. The Maintainer selected `editorial`, so only that direction is registered as the animated `QuoteReel` composition.

## Developer commands

```sh
bun install --frozen-lockfile
bun run studio
bun run stills
bun test
bun run typecheck
bun run render
```

- `bun run stills` writes both 1080×1920 PNGs to `out/stills/`.
- `bun run render` discovers and validates `QuoteReel`, renders `out/quote-reel.mp4`, and exits nonzero if discovery, contract validation, rendering, or the nonempty-file check fails.
- Render telemetry uses OpenTelemetry console exporters only: one trace span, attempt/error counters, a duration histogram, and one contextual JSON completion or failure log.

The MP4 output is 1080×1920, 30 fps, 240 frames/eight seconds, H.264 with yuv420p pixels. Composition motion is derived exclusively from the Remotion frame number.
