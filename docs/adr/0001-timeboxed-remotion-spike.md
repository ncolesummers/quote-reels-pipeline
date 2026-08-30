# ADR 0001: Evaluate Remotion with a timeboxed still-first spike

- Status: Accepted
- Date: 2026-08-29

## Context

The Quote Reels Pipeline needs evidence that a code-defined motion tool and a human direction gate can produce a deterministic vertical MP4. The earlier planning proposal coupled that question to agent orchestration, model/provider routing, judges, image generation, and a reusable artifact state machine before any executable render existed.

## Decision

Use Remotion as a spike hypothesis, not as an accepted production architecture. Keep the experiment to one fixed quote, two static directions, one Maintainer selection, and one animated direction. Use system fonts, in-code colors, frame-derived motion, a local developer command surface, and proportional OpenTelemetry console instrumentation around the render. The implementation remains neutral to agents, workflow frameworks, model providers, and image-generation services.

## Consequences

This isolates the rendering and still-first workflow questions and keeps setup reversible. It intentionally does not establish configurable inputs, reusable orchestration, service boundaries, hosted telemetry, asset-generation backends, or production abstractions. Any production architecture decision waits for the measured spike evaluation and requires a new ADR.
