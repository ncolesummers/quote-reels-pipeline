# User Journeys

Status: Draft v0.2, M0, revised after dual review

## Journey 1: The Maintainer, from quote to posted Reel

The Maintainer produces weekly Reels alone, owns DESIGN.md, and makes every gate decision. Fable coordinates the work, while automation keeps generated candidates hidden until their required checks are complete.

In the tables below, **Gate decided** means the gate decided in this step, or none.

| Step | What the Maintainer does | Who acts | Artifact that crosses the boundary | Gate decided |
| --- | --- | --- | --- | --- |
| 1 | Supplies quote text, attribution, mood, audience, constraints, and must-avoid guidance, then runs `visualize`. | Maintainer and Fable | Command record and initial Brief input | none |
| 2 | Waits while the request becomes a structured Brief and design rubric. | Fable | Brief with FR-1.1 fields, FR-1.4 rubric, and FR-1.6 duration fields | none |
| 3 | Reviews quote-length and duration validation. | gauntlet runner, CI or local, then Maintainer | Validation report using the 12 to 300 Unicode code point bounds (proposed) and the three duration fields | none |
| 4 | Approves the Brief or rejects it with notes. | Maintainer | Approved Brief, rubric, and G1 decision record | G1 brief approval |
| 5 | Waits while directions and frames are created without human exposure. | Fable dispatches, Opus proposes 2 to 3 directions (proposed), and the backend renders 3 to 4 frames per direction (proposed) | Unreviewed Styleframes with prompts, parameters, divergence axes, source Brief, and DESIGN.md revision | none |
| 6 | Waits while every generated frame receives its static pre-check. | gauntlet runner, CI or local | FR-2.5 report for safe zones, contrast, palette tokens, and type tokens | none |
| 7 | Waits while failed directions are regenerated once if fewer than two directions pass. | Fable and the image backend | Passing directions, or a shortfall record linked to the retry and its added pre-check constraints | none |
| 8 | Waits while the passing directions are ranked against the Brief rubric. | Opus judge tier | Reproducible ranking and rationale for every passing direction | none |
| 9 | Reviews only passing, ranked directions, or the disclosed shortfall, then picks one or rejects the set with notes. | Maintainer | Selected direction and G2 decision record, or rejection record | G2 direction pick |
| 10 | Runs `build` after G2 has approved a direction. | Maintainer starts, Fable verifies the phase lock | Build command record tied to the approved direction | none |
| 11 | Waits while the low-resolution sequence is assembled. | Fable dispatches, luna scaffolds, and sol handles judgment-heavy motion work | Animatic manifest and Remotion entry point at 540x960 (proposed) and 12 fps (proposed) | none |
| 12 | Reviews the Animatic, preview result, known limitations, and timing summary. | gauntlet runner, CI or local, then Maintainer | FR-3.4 preview report | none |
| 13 | Approves the Animatic or rejects it with notes. | Maintainer | Approved Animatic specification and G3 decision record | G3 animatic approval |
| 14 | Waits while the production candidate renders without human exposure. | Fable and render backend | H.264 MP4 at 1080x1920 and 30 fps by default (proposed), plus render metadata | none |
| 15 | Waits while the candidate receives Audit and Clarify. | gauntlet runner, CI or local | Per-candidate report with blocking and advisory findings | none |
| 16 | Waits for Harden only if the composition, template, DESIGN.md, or gauntlet code changed since the last run. | gauntlet runner, CI or local | Harden report, or a recorded not-required result | none |
| 17 | Waits for isolated sol and Opus review only if a substantive artifact defined by FR-8.5 changed. | sol and Opus reviewers | Separate process findings, or the packet statement "no substantive artifact changed, no process review required" | none |
| 18 | Reviews the single MP4 candidate, reports, provenance, and applicable process findings, then approves or rejects it. | Maintainer | Approved H.264 MP4, provenance record, and G4 decision record | G4 ship approval |
| 19 | Manually posts the approved Reel to Instagram. | Maintainer | MP4, attribution, and provenance | none |
| 20 | Runs `maintain` when context changes require regeneration and stale handling. | Maintainer, Fable, and gauntlet runner | New revisions and FR-7.6 stale-state transitions | none |

### Brief

`visualize` records the quote, attribution, mood, audience, constraints, must-avoid guidance, and the design rubric. The Brief preserves the supplied quote and attribution, and records exactly `duration_target_s`, `duration_min_s`, and `duration_max_s`. Validation applies the configured 12 to 300 Unicode code point bounds (proposed) and the duration ordering before G1. No Styleframes work starts until the Maintainer approves G1.

### Styleframes

After G1, Opus proposes 2 to 3 treatment directions (proposed), and the backend renders 3 to 4 static hero frames per direction (proposed). The Maintainer never sees raw generated directions. Every frame first receives the FR-2.5 static pre-check. The judge then ranks only passing directions and records its rationale before G2 presents them.

If fewer than two directions pass, the skill regenerates the failing directions once, adding the pre-check findings as constraints. If fewer than two still pass, G2 discloses the shortfall. The Maintainer may reject the set with notes, which is a G2 rejection rather than a new gate.

### Animatic

After G2, the Maintainer runs `build`, Fable dispatches the work, luna handles spec-clear scaffolding, and sol handles judgment-heavy motion choices. The Animatic targets 540x960 (proposed) at 12 fps (proposed). Its preview subset checks rendering, duration, scaled safe zones, and quote and attribution fidelity. Contrast and token compliance wait for Final Render. G3 presents the complete sequence, preview result, limitations, and timing summary.

### Final Render and delivery

The production candidate renders without human exposure at exactly 1080x1920 and 30 fps by default (proposed). A different frame rate requires G1 approval. Audit and Clarify run next. Harden runs only on the changes named in step 16. Isolated dual process review runs only when an FR-8.5 substantive artifact changed. These paths converge before G4.

Licensed font mode, zero blocking gauntlet failures, current artifacts, required process review, and complete provenance are prerequisites for G4 approval. Delivery hands off the approved MP4, attribution, and provenance. Instagram caption text is authored by the Maintainer outside the pipeline under ADR-011.

Pipeline artifact records automatically retain timestamps and decisions. The M4 weekly metrics review reads those records and distinguishes active time, generation, rendering, failed-check rework, and human decision delay. `maintain` remains scoped to FR-9.3 regeneration after context changes and FR-7.6 stale handling.

## Rejection and rework

Rework preserves accepted context unless the rejection notes change it. New revisions retain the rejected revision for comparison, and FR-7.6 resets dependent approvals before regeneration.

| Gate | What is rejected | What becomes a new revision | What resets to pending (FR-7.6) | Where the Maintainer re-enters |
| --- | --- | --- | --- | --- |
| G1 | Brief or rubric | Brief and rubric | G1, G2, G3, and G4 | Brief review |
| G2 | The presented set or every available direction | Styleframes directions under the same approved Brief | G2, G3, and G4 | Ranked Styleframes review |
| G3 | Animatic | Animatic under the same chosen direction | G3 and G4 | Animatic review |
| G4 | Final Render | Final Render under the approved Animatic, unless notes change the Brief | G4, or G1 through G3 when the Brief changes | Final Render review, or Brief review when the Brief changes |

### Compact flow

```mermaid
flowchart LR
    B[Brief] --> G1["G1 brief approval"]
    G1 -->|approve| S[Styleframes]
    G1 -->|reject| B
    S --> G2["G2 direction pick"]
    G2 -->|approve| A[Animatic]
    G2 -->|reject| S
    A --> G3["G3 animatic approval"]
    G3 -->|approve| F["Final Render"]
    G3 -->|reject| A
    F --> Q["Audit and Clarify"]
    Q --> H{"Harden required?"}
    H -->|yes| HR[Harden]
    H -->|no| C[Converge]
    HR --> C
    C --> R{"Process review required?"}
    R -->|yes| DR["Dual process review"]
    R -->|no| RC[Converge]
    DR --> RC
    RC --> G4["G4 ship approval"]
    G4 -->|approve| P["Manual post"]
    G4 -->|reject| F
    P --> M[maintain]
```

### Time budget

The M0 target is under 45 minutes (proposed) of active time from Brief creation to a publishable MP4 for a standard quote. Human decision delay is excluded from active time. Wall time, including human decision delay, is reported separately. Early runs establish a baseline, and trend claims begin after at least four weekly cycles.

## Journey 2: The Contributor, adding a gauntlet check

The Contributor adds a check or template through a small, reviewable change. The Maintainer retains routing and merge authority.

| Step | What the Contributor does | Who acts | Artifact that crosses the boundary | Gate decided |
| --- | --- | --- | --- | --- |
| 1 | Opens an issue with the story, acceptance criteria, affected gates, routing, and eval impact. | Contributor | Issue and proposed scope | none |
| 2 | Responds to the Maintainer's scope and routing decision. | Maintainer and Contributor | Routing tag and clarified criteria | none |
| 3 | Writes failing tests or fixtures, runs them to show the failure, then implements the smallest passing change. | Contributor, luna for spec-clear work, or sol for judgment-heavy work | Red and green evidence with the implementation | none |
| 4 | Runs the applicable gauntlet locally in fallback font mode. | gauntlet runner, local | Local report and fixture evidence | none |
| 5 | Opens a PR with tests, fixtures, rationale, and any required Harden update. | Contributor | Reviewable PR | none |
| 6 | Waits for isolated dual review using an identical brief. | sol and Opus reviewers | Separate P0 to P3 findings | none |
| 7 | Resolves P0 findings and fixes P1 findings. | Contributor | Updated PR and preserved review record | none |
| 8 | Waits for the Maintainer's final review and merge, and responds to questions. | Maintainer | Merged change and required-check evidence | none |
| 9 | Confirms the applicable Harden path passes in CI. | gauntlet runner, CI | Harden report and retained fixture results | none |

Fallback fonts are valid for tests and CI but never establish publishability. The completion condition is reviewable evidence: the check exists, fixtures cover its boundaries, process findings are dispositioned, and the required CI path passes.

## Journey 3: The Forker, adapting the brand

The Forker changes only PRODUCT.md, DESIGN.md, `gauntlet.config`, and fonts, as defined by FR-9.5.

| Step | What the Forker does | Who acts | Artifact that crosses the boundary | Gate decided |
| --- | --- | --- | --- | --- |
| 1 | Clones the repository and runs `init`. | Forker and Fable | PRODUCT.md, DESIGN.md, and `gauntlet.config` | none |
| 2 | Replaces the supported context, configuration, and fonts. | Forker | Fork-specific setup | none |
| 3 | Runs Harden fixtures in the selected font mode. | gauntlet runner, CI or local | Regression fixture report | none |
| 4 | Creates and validates the first Brief. | Forker, Fable, and gauntlet runner | Structured Brief, rubric, and validation report | none |
| 5 | Approves or rejects the first Brief. | Forker | Approved Brief, rubric, and G1 decision record | G1 brief approval |
| 6 | Runs Styleframes through pre-check and ranking. | Fable, Opus for direction proposals, image backend, gauntlet runner, and judge | Passing, ranked Styleframes | none |
| 7 | Picks a direction or rejects the set. | Forker | Selected direction and G2 decision record | G2 direction pick |
| 8 | Builds and reviews the first Animatic. | Forker, Fable, luna, sol, and gauntlet runner | Animatic and preview report | none |
| 9 | Approves or rejects the Animatic. | Forker | Approved Animatic and G3 decision record | G3 animatic approval |

Licensed mode can produce a publishable artifact when required fonts are present. Fallback mode supports fixtures and local testing but can never pass G4. Later context changes mark dependent artifacts stale and reset affected approvals before `maintain` regenerates them.

## Shared evidence and ownership

Every artifact has a stable identifier, revision, source identifiers, context revisions, outputs, decisions, findings, command state, font mode, and a status of `pending`, `approved`, `rejected`, or `stale`. Later phases consume only the approved artifact from the immediately preceding phase. Failed commands cannot create successful artifacts.

The Brief anchors quote and attribution fidelity. The selected Styleframe anchors visual intent. The Animatic anchors timing and motion. The Final Render anchors delivery. Provenance connects those revisions to the gauntlet reports, any required process review, and the human gate records.

Fable orchestrates. Opus handles deep reasoning and direction proposals. luna handles spec-clear bulk work. sol handles adversarial review and judgment-heavy implementation. The gauntlet runner, in CI or locally, performs deterministic mechanical checks. Humans alone decide G1 through G4.
