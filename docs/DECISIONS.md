# Decision Log

This log records lightweight architectural decisions for the motion-design pipeline. Each decision is one paragraph of prose followed by its status, context, decision, and consequences. Status vocabulary is Proposed, Accepted, Superseded by ADR-NNN, or Deprecated. An ADR is never edited after acceptance except to change its status line; a replacement is a new ADR that names the one it supersedes. New decisions are added at the bottom.

## ADR-001: Remotion over Claude Design for output

The pipeline needs exportable, reproducible MP4 output with full control over codec, dimensions, frame rate, and programmatic text layout. Claude Design canvases are useful for static exploration, but their video export control is insufficient.

**Status:** Accepted

**Context:** The output must be reproducible and provide programmatic control over video rendering and text layout.

**Decision:** Remotion is the render engine. Styleframes may be produced by any image tool.

**Consequences:** The project adopts a React and Node toolchain and accepts the risk of Remotion API churn described in PRD section 9.

## ADR-002: Adopt Impeccable's shape, do not install Impeccable

Impeccable's init, visualize, build, gauntlet, and maintain loop has the right shape for this work, but its skill targets web UI and carries a separate design vocabulary. Two skills with different vocabularies would collide.

**Status:** Accepted

**Context:** The repository needs the useful lifecycle shape without importing a web-UI-specific vocabulary or dependency.

**Decision:** One repository skill owns the motion-design vocabulary. The host environment may have Impeccable installed for other projects, but this repository's skill must never depend on it.

**Consequences:** The project ports the gauntlet to video itself, as described in PRD section 7.1.

## ADR-003: Fixed brand constraints in DESIGN.md

Stock Impeccable decides type and palette per surface, while a brand account needs every reel to look like the same brand. Fixed constraints make each reel a selection within a coherent system.

**Status:** Accepted

**Context:** The project needs consistent brand expression across reels while preserving bounded creative choice for each reel.

**Decision:** Palette, type system, including the Butterick library and Berkeley Mono, motion vocabulary, and pacing are fixed in DESIGN.md before any surface. Per-reel work chooses within those tokens.

**Consequences:** The Forker replaces DESIGN.md rather than pipeline code, and a token-compliance check is maintained.

## ADR-004: Adversarial dual review as standing policy

Single-reviewer agents can anchor on their own draft, while cross-provider reviewers can catch different classes of error. Independent review therefore applies to planning documents as well as implementation.

**Status:** Accepted

**Context:** The project needs a repeatable review pattern that reduces self-confirming errors and preserves a human decision point.

**Decision:** Every substantive artifact receives exactly one isolated sol reviewer and one isolated Opus reviewer with an identical brief (PRD FR-8.4). A different pairing requires a recorded exception in the review record. Reviewers return findings only, classified P0 through P3; the orchestrator merges findings and a human makes the final gate decision.

**Consequences:** Review consumes more tokens, which is accepted while usage is abundant.

## ADR-005: Model routing policy

The pipeline assigns work by reasoning depth and review responsibility so that orchestration remains lean and judgment-heavy work receives focused attention.

**Status:** Accepted

**Context:** Different pipeline tasks need different levels of reasoning, bulk throughput, and adversarial judgment.

**Decision:** Fable orchestrates and stays lean; Opus subagents handle deep reasoning with explicit effort; luna handles spec-clear bulk work; sol handles adversarial review and judgment-heavy implementation. Verified on 2026-08-22 with codex plugin version 1.0.6: helper `scripts/codex-companion.mjs task` accepts `--model <id>` and `--effort <none|minimal|low|medium|high|xhigh>`, and model ids `gpt-5.6-luna` and `gpt-5.6-sol` were confirmed by dry run. The runner is write-capable only when the forwarder adds `--write`; the subagent leaves model and effort unset unless the request names them. The plugin does not run `codex exec` directly.

**Consequences:** Routing tags are recorded in issues and the backlog.

## ADR-006: License: MIT

The repository needs a permissive license that is common in the Remotion ecosystem and does not create copyleft friction for Forkers. Fonts are excluded from the repository, so they do not create a license conflict.

**Status:** Proposed, awaiting Maintainer approval in the M0 PR

**Context:** The project wants permissive reuse while keeping third-party font licensing separate. Remotion has its own license terms for companies above a size threshold, so users must check remotion.dev/license.

**Decision:** Use MIT for this repository's code and docs.

**Consequences:** The license remains subject to Maintainer approval, and users remain responsible for checking Remotion's separate license terms.

## ADR-007: Human gates never automated

The judge tier could in principle auto-advance a candidate, but the pipeline's purpose includes preserving human taste and accountability at each approval point.

**Status:** Accepted

**Context:** Automated ranking can assist review, but it cannot replace the human taste decisions represented by the four gates.

**Decision:** G1 through G4 require a human decision record. The judge ranks candidates but never picks one.

**Consequences:** The human-gate contract is part of PRD section 6.

## ADR-008: Gauntlet split into per-candidate checks and fixture suite

The PRD dual review found that running Harden fixtures independently for every candidate was incoherent. Candidate checks and reusable regression fixtures therefore have separate scopes.

**Status:** Accepted

**Context:** Audit and Clarify provide useful candidate-specific feedback, while Harden needs stable, versioned fixtures for regression testing.

**Decision:** Run Audit and Clarify per candidate. Run Harden in CI and whenever a composition, template, DESIGN.md, or gauntlet code changes, exactly as PRD 7.1 requires. Maintain Harden as a versioned fixture suite.

**Consequences:** M2 carries a preview subset and M3 carries the full suite, reflecting ROADMAP adjustment 2.

## ADR-009: Styleframe image backend

The pipeline needs a styleframe image backend, but the best option depends on the available tools and the quality of their outputs at M2.

**Status:** Proposed

**Context:** Styleframes must be reproducible, brand-aligned, and usable as inputs to the pipeline.

**Decision:** Defer the backend choice to the start of M2, but fix the contract now: any backend must accept a text prompt plus DESIGN.md tokens, return a 1080x1920 PNG, and record the prompt, parameters, model id, and seed where supported in the styleframe artifact (FR-2.4). Candidates to evaluate at M2 are an image model reachable through an API or a Claude Design canvas exported to PNG.

**Consequences:** M2 starts with a one-day backend bake-off against the contract.

## ADR-010: Animatic audio

Audio adds scope to animatic production and is not needed to approve motion and timing in v1.

**Status:** Proposed

**Context:** Animatics need to communicate visual motion and pacing while Final Render owns delivery concerns.

**Decision:** Animatics carry no audio in v1; audio is a Final Render concern and is out of scope unless a Brief records a required audio track, in which case it is a must-avoid violation for v1 and the Brief fails G1 validation.

**Consequences:** No audio checks run in the gauntlet at M3.

## ADR-011: Captions and on-screen subtitles

The v1 pipeline needs a narrow text contract so that visual review remains focused on the quote and attribution.

**Status:** Proposed

**Context:** Instagram caption text is authored by the Maintainer outside the pipeline and does not need to be rendered into the video artifact.

**Decision:** Captions and on-screen subtitles are out of scope for v1; the only on-screen text is the quote and attribution. Instagram caption text is authored by the Maintainer outside the pipeline and is not a pipeline artifact.

**Consequences:** The USER-JOURNEY delivery step hands off the MP4 and attribution only.

## ADR-012: Judge model

The judge tier needs a pinned model and independent review boundary for reproducible evaluation.

**Status:** Proposed

**Context:** The judge evaluates candidates while sol provides adversarial review, so the two roles must remain independent.

**Decision:** The judge tier runs on Claude Opus, with the model id recorded per run and initially `claude-opus-5`, as a Claude Code subagent with the rubric and prompt version pinned in the repo. sol is not used as judge so that judge and adversarial reviewer are independent.

**Consequences:** FR-2.7 provenance fields are required, with a reproducibility check at M4.
