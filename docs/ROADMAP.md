# Roadmap

Status: Draft v0.2, M0, revised after dual review

Milestones are sequential; a milestone may only depend on contracts delivered by earlier milestones, and this document was restructured so that holds. A milestone is done when all exit criteria hold and dual review of its substantive artifacts has no unresolved P0.

## Why this decomposition

This roadmap makes three deliberate adjustments:

1. M1 puts PRODUCT.md and DESIGN.md before the Remotion skeleton, so later artifacts have fixed palette, type, motion, and pacing context.
2. M2 pulls forward the checks, judge output, timestamps, and lifecycle behavior needed to reach G2 direction pick and G3 animatic approval.
3. M3 pulls forward Final Render and G4 ship approval, so the complete product path exists before judge hardening and polish.

## Milestone summary

| Milestone | Theme | Exact PRD requirements or portions delivered | Exit criterion | Primary routing |
| --- | --- | --- | --- | --- |
| M0 | Repo and planning | FR-8.4 (planning records; workflow integration lands in M4), FR-8.5 (planning P0 gate; workflow integration lands in M4), FR-9.4 (contract and templates; records land with their gates) | Planning is reviewed, gate templates validate, open questions have recorded dispositions, the repo is pushed, and backlog issues are filed. | Fable orchestrating, luna drafting, Opus and sol reviewing |
| M1 | Brand context and render skeleton | FR-5.1, FR-5.2, FR-5.3, FR-6.1, FR-6.2, FR-6.3, FR-6.4 (fallback CI; G4 rejection lands in M3) | A media-inspected MP4 renders in licensed and fallback modes, and licensed mode fails clearly when a required font is absent. | Fable orchestrating, luna implementing, Opus reviewing |
| M2 | Reachable skill funnel | FR-1.1, FR-1.2, FR-1.3, FR-1.4, FR-1.5, FR-1.6, FR-2.1, FR-2.2, FR-2.3, FR-2.4, FR-2.5, FR-2.6, FR-2.7, FR-2.8, FR-3.1, FR-3.2, FR-3.3, FR-3.4, FR-3.5, FR-3.6, FR-5.4, FR-7.1, FR-7.2, FR-7.3, FR-7.6, FR-9.1, FR-9.2 (visualize and build: Animatic half; Final Render half lands in M3), FR-9.3 (maintain lifecycle; gauntlet lands in M3), FR-9.4 (G1 to G3 records) | A standard quote reaches an approved Animatic with ranked Styleframes, preview evidence, timestamps, revision history, and stale propagation. | Fable orchestrating, Opus designing, luna implementing, sol reviewing |
| M3 | Full gauntlet as CI and first end-to-end reel | FR-4.1, FR-4.2, FR-4.3, FR-4.4, FR-4.5, FR-6.4 (G4 rejection), FR-7.4, FR-7.5, FR-9.2 (build: Final Render half), FR-9.3 (gauntlet), FR-9.4 (G4 record) | Journey 1 completes with an approved licensed H.264 MP4, full provenance, and a check-to-test matrix that proves every blocking disposition. | Fable orchestrating, luna implementing, sol reviewing |
| M4 | Judge hardening, review integration, and metrics | FR-8.1, FR-8.2, FR-8.3, FR-8.4 (workflow integration), FR-8.5 (workflow integration) | Judge reproducibility, isolated dual review, Journey 2, and every success metric are demonstrated from recorded evidence. | Fable orchestrating, Opus and sol reviewing, luna implementing |
| M5 | Polish, templates, and first public release | FR-9.5 | The release candidate passes the Forker path and re-verifies licensed provenance and G4 ship approval. | Fable orchestrating, luna implementing, sol reviewing |

## M0 Repo and planning

Deliver the planning and contribution surface:

- PRD, journeys, roadmap, backlog, issue templates, CONTRIBUTING, README, DECISIONS, and `.gitignore`.
- A `gh` setup script and `fonts/README`.
- The gate decision record contract and templates for G1 brief approval, G2 direction pick, G3 animatic approval, and G4 ship approval under FR-9.4. Actual run records land with their gates.
- ADR-009 for the Styleframe image backend, ADR-010 for Animatic audio, ADR-011 for captions, and ADR-012 for the judge model, recorded in `docs/DECISIONS.md` as dispositions for all four PRD section 10 questions.
- Isolated dual review records for substantive planning artifacts under FR-8.4 and FR-8.5.

Exit criterion: planning artifacts have isolated Opus and sol review with identical briefs, no unresolved P0, and preserved findings; the four gate templates validate; ADR-009 through ADR-012 record every open-question disposition; the repo is pushed; and the first backlog issues are filed. Fable orchestrates, luna drafts, and Opus and sol review.

## M1 Brand context and render skeleton

Build the fixed context and minimal renderer:

- PRODUCT.md defines output intent, workflow context, constraints, and the Maintainer's reference machine.
- DESIGN.md is the only source for production palette and type tokens and also defines motion vocabulary and pacing.
- `gauntlet.config` contains the proposed configurable bounds and safe zones.
- `fonts/` follows the documented, gitignored convention and supports licensed and fallback modes without committing licensed files.
- A Remotion project renders a placeholder composition in both font modes, CI renders it in fallback mode without licensed fonts, and each phase record identifies the PRODUCT.md and DESIGN.md revisions read.

Exit criterion: media inspection confirms container `mp4`, codec `h264`, exact 1080x1920 dimensions, the frame-rate rule in FR-4.1, duration within the 6 to 30 second product bounds, and recorded font mode. Both font modes render successfully when configured, composition tokens come only from DESIGN.md, and removing a required font makes the licensed-mode build fail loudly with that font named.

## M2 Reachable skill funnel

Implement the first approved path:

- `SKILL.md` and references implement `init`, `visualize`, the Animatic half of `build`, and the lifecycle behavior of `maintain`.
- Brief validation, preservation, rubric creation, and G1 brief approval implement FR-1.1 through FR-1.6.
- Styleframes record divergent directions, frames, prompts, parameters, DESIGN.md context, and the static pre-check required before G2 direction pick.
- The minimum judge tier implements FR-2.7 with a ranked list, rationale, relevant uncertainty, candidate identifiers, model identifier, prompt version, rubric version, temperature, and seed where supported.
- The Animatic preview covers render integrity, Brief duration bounds, scaled safe zones, quote fidelity, and attribution fidelity before G3 animatic approval.
- Every phase artifact records start, gate-presented, human-decided, and completed timestamps.
- Stable statuses, command failure state, context-change invalidation, preserved revisions, and stale propagation to pending implement FR-7.1, FR-7.2, FR-5.4, FR-7.3, and FR-7.6.

Exit criterion: a standard quote reaches an approved Animatic with valid G1 to G3 decision records, a selected ranked direction, preview evidence including attribution fidelity, four timestamps per completed phase, preserved revision history, and a test proving that a context change marks dependents stale and resets affected approvals to pending.

## M3 Full gauntlet as CI and first end-to-end reel

Complete the product path and its mechanical evidence:

- Implement Final Render, G4 ship approval, the Final Render half of `build`, the artifact index, and complete provenance.
- Reject every fallback-mode artifact at G4 ship approval.
- Implement every Audit and Clarify check in PRD section 7.1 with its blocking or advisory disposition.
- Add the Boundary fixtures and Text-system fixtures as the Harden suite.
- Add the `gauntlet` command, a stable report, and CI in fallback font mode.
- Maintain a check-to-test matrix covering every PRD section 7.1 check.

Exit criterion for Journey 1: one standard quote of 40 to 160 Unicode code points moves from Brief through an approved, provenance-complete, licensed-mode H.264 MP4 with G1 to G4 decision records. The gauntlet report enumerates every PRD section 7.1 check and its disposition. One negative fixture per blocking check fails CI, while the advisory orphan case reports its finding and leaves CI green.

## M4 Judge hardening, review integration, and metrics

Harden judgment and aggregate operating evidence:

- Rerun the M2 judge with identical inputs to test reproducibility without giving it gate authority.
- Record Fable as orchestrator with each delegated task and integrated result.
- Record Opus task domain, model, reasoning effort, brief, and result, and record work classification for luna bulk work and sol judgment-heavy work.
- Launch isolated sol and Opus reviewers with an identical brief and preserve identity, severity, evidence, recommended disposition, and disagreements.
- Aggregate active time, wall time, decisions, revisions, and gauntlet results into the PRD section 8 metrics.
- Time a fresh-clone Forker setup through the first Animatic to produce the Forker setup metric input; Journey 3 completion and release qualification remain in M5.
- Run the Maintainer's weekly metrics review and keep trend claims gated on the required sample size.

Exit criterion: two identical-input judge runs produce the same top pick. Run records identify Fable's orchestration and integrated results and prove that Opus, luna, and sol work followed FR-8.2 and FR-8.3. One pull request has two separate reviewer records, one from sol and one from Opus, created from an identical brief, with disagreements preserved and zero unresolved P0. The weekly review produces every PRD section 8 metric from recorded timestamps. Journey 2 also completes when the Contributor, or a simulated Contributor on a fresh clone, lands a new gauntlet check through the issue template, dual review, and CI.

## M5 Polish, templates, and first public release

Finish the reusable and onboarding surface:

- Deliver two or three reusable composition templates.
- Complete the README quickstart and issue labels.
- Exercise Journey 3 through PRODUCT.md, DESIGN.md, `gauntlet.config`, and fonts without pipeline code changes.
- Re-verify the M3 delivery evidence on the release candidate before tagging `v0.1.0`.

Exit criterion: a second person, acting as the Forker on a fresh clone, reaches the first approved Animatic using only the README and supported customization files. The release tag also requires at least one licensed-mode MP4 with a G4 ship approval record and complete FR-7.5 provenance.

## Metrics ownership

| PRD section 8 metric | First milestone producing its inputs |
| --- | --- |
| Brief to publishable MP4 median time | M3, when G4 ship approval completes the M2 timestamp chain |
| Gate rejection rate | M2, from revision and G1 to G3 decision records |
| Gauntlet first-pass rate | M3, from complete Audit and Clarify reports |
| Rework loops per Reel | M2, from preserved revisions and rejection decisions |
| Forker setup time | M4, from the timed fresh-clone setup exercise |

## Not on the roadmap

- Auto-posting to Instagram, a web UI, or runtime brand switching.
- A general video editor, per-surface palette or type choices, or formats other than 9:16.
- Inferring a brand system when DESIGN.md is absent or incomplete.

## Risks by milestone

- M1: Remotion churn and font licensing can break reproducibility. Pin the supported version, retain the render contract, never commit licensed fonts, and use fallback mode in CI.
- M2: Image generation and judge output can vary. Preserve inputs and versions, require divergent directions, and keep human gate authority.
- M3: Platform constraints can change. Keep configurable values in `gauntlet.config`, retain media inspection, and report each check disposition.
- M4: Judge drift or model deprecation can change rankings. Retain outputs, test reproducibility, and preserve reviewer disagreement.
- M5: Generation costs can change. Record usage by phase, bound generation counts, and provide a low-cost local iteration path.

External generation or rendering failure must preserve completed artifacts, identify the affected phase, and state whether retrying is safe. No milestone may bypass a blocking check, an unresolved P0, or a required human gate.
