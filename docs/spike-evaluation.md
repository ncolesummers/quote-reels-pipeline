# Half-Day Remotion Workflow Spike Evaluation

## Outcome

The spike produced two readable 1080×1920 stills for the fixed quote, paused for a Maintainer choice, and animated only the selected `editorial` direction. The final MP4 preserves the selected still's cool-paper, navy-ink composition and adds one typesetter-measure reveal before holding the approved frame.

## Time and human loop

- Worktree start: 2026-08-29T18:20:56Z
- Human selection recorded: 2026-08-29T18:38:48Z
- First playable MP4: 2026-08-29T18:41:58Z
- Setup through both stills: at most 17 minutes 52 seconds, below the 45-minute stop threshold
- First playable MP4: 21 minutes 2 seconds after worktree start, before the three-hour stop threshold
- Active implementation time: approximately 62 minutes across setup, implementation, render verification, review fixes, and documentation; inactive and managed-approval waiting excluded
- Human correction loops: 1; the Maintainer flagged the technical still's inaccessible contrast while selecting `editorial`; final QA corrected the rejected still without changing the selected motion direction

## Verification

- Contract TDD: four red-first cycles, three retained as evidence files, followed by 12 passing tests and 34 assertions
- TypeScript: `bun run typecheck` passed
- Dependency audit: `bun audit` reported no known vulnerabilities
- Stills: both outputs are nonempty 1080×1920 PNGs and were visually inspected for fit and clipping
- Motion inspection: frames 0, 30, 84, and 118 confirmed the paper field, measuring-rule reveal, complete quote, and settled selected still
- Media probe: H.264, yuv420p, 1080×1920, 30 fps, 240 frames, 8.000 seconds
- Render smoke output: 457,939 bytes
- Determinism: two full final renders produced the same SHA-256, `ec3b5488ae077c1a5b8cbe60c3eb309f21065229743d09b6a14a41632e34d09d`
- Clean-install check: a separate empty temporary directory installed 255 packages from `bun.lock` with `bun install --frozen-lockfile`; tests, typecheck, and Remotion bundling passed there
- Studio listener: direct startup was blocked in the managed local environment because its sandbox exposed no ports; the clean-install GitHub Actions job started Studio successfully and completed the full verification workflow in [run 33293108945](https://github.com/ncolesummers/quote-reels-pipeline/actions/runs/33293108945)

## Failures and observability evidence

- Expected TDD failures: missing contract module, missing editorial motion module, and missing render-contract module
- Setup failure: the first headless-Chrome download was blocked by sandbox DNS; the explicitly permitted retry completed
- Render failure: the first smoke attempt failed closed when macOS denied Chromium's sandboxed Mach port; the failure path emitted one error counter, a duration histogram sample, a structured error log, and trace `f07311ea79e631379e8ef46249d287af` / span `9cf6c7265ea55fee`
- Successful final render 1: 15,417.224 ms, trace `0ffbbdf334d9188f1a63025e9d812b3f` / span `0e3231358433f76d`
- Successful final render 2: 14,469.479 ms, trace `8aae9a17fc22447b6ea1eaf7331f0b70` / span `5e9f05721eb4d6b9`
- Telemetry stayed local: one render span, attempt/error counters, a duration histogram, and one contextual completion/failure JSON log per attempt, all exported to the console

## Scope check

No custom agent skill, workflow framework, artifact state machine, judge, image-generation backend, provider/model routing, configurable input schema, user-facing CLI, collector, hosted observability backend, or distributed propagation was introduced. Production architecture remains deferred to a separate decision.

## Recommendation

go
