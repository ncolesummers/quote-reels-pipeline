# Quote Reels Pipeline: Product Requirements

Status: Draft v0.2, M0, revised after dual review

## 1. Problem statement

Producing a weekly animated quote Reel by hand takes hours of design iteration. A system that generates code directly from a loose prompt produces generic motion and wastes cycles because the people responsible for taste have not agreed on a target image first.

The product must provide a repeatable, agent-driven pipeline that turns a quote and a brand context into a publishable animated quote Reel. Human taste must remain decisive at explicit gates, while automation handles exploration, rendering, mechanical verification, and structured review.

## 2. What it is

The product is a Remotion-based pipeline for animated quote graphics in a 9:16, 1080x1920 format. Each Reel must be between 6 and 30 seconds. The pipeline follows a design-thinking funnel: Brief, Styleframes, Animatic, Final Render. Persistent context lives in PRODUCT.md and DESIGN.md, which define the fixed palette, type system, motion vocabulary, and pacing.

The pipeline is styleframe-first. It generates static hero frames before production code is written, then codes toward the direction selected by the human. One agent skill exposes five commands, borrowing the workflow shape of Impeccable without requiring Impeccable to be installed:

- `init`
- `visualize`
- `build`
- `gauntlet`
- `maintain`

## 3. Goals and non-goals

### 3.1 Goals

- The pipeline should reach a publishable MP4 in tens of minutes for a standard quote.
- Every Reel must pass a mechanical gauntlet before the human sees the final candidate.
- Every Styleframe direction must pass its required pre-check before the human sees it.
- The human must remain responsible for taste decisions at every gate.
- A Forker must be able to adapt the pipeline to their own brand files without changing pipeline code.
- Each generated artifact must retain enough context to support review, reproduction, and targeted rework.
- A rejected artifact should be revisable without discarding accepted context and decisions that still apply.
- A run should make its current phase, blocking gate, and next required action apparent from its status record.

### 3.2 Non-goals

- Version 1 must not auto-post to Instagram.
- Version 1 must not provide a web UI.
- Version 1 must not switch between multiple brands at runtime.
- The product is not a general video editor.
- The product must not support per-surface type or palette choices. The brand is fixed by DESIGN.md.
- Version 1 must not support formats other than 9:16.
- Version 1 must not infer a brand system from a generated frame when DESIGN.md is absent or incomplete.

## 4. Personas

| Persona | Role and needs | Acceptance implication |
| --- | --- | --- |
| The Maintainer | The Maintainer produces weekly Reels alone, owns DESIGN.md, and makes the final judgment at every gate. | The pipeline must expose clear gate artifacts, concise rejection controls, and deterministic checks without hiding creative choices. |
| The Contributor | The Contributor is an occasional OSS contributor who adds gauntlet checks or templates. | The pipeline must make routing rules, contracts, and review findings explicit enough for a contributor to extend safely. |
| The Forker | The Forker adapts the pipeline to their own brand. | The Forker must be able to replace context files, configuration, and fonts without touching pipeline code. |

## 5. Functional requirements by phase

### 5.1 Brief

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-1.1 | The pipeline must collect quote text, attribution, mood, audience, constraints, and must-avoid guidance in a structured Brief. | A saved Brief contains every field, including an explicit value when a field is intentionally empty. |
| FR-1.2 | The pipeline must validate quote length against the configured bounds of 12 to 300 Unicode code points inclusive (proposed) before Styleframes begins. The bounds live in the single versioned configuration file, `gauntlet.config`. | An invalid Brief is rejected with the measured length and applicable bounds. |
| FR-1.3 | The pipeline must preserve the quote and attribution supplied in the Brief for downstream comparison. | Downstream artifacts reference the Brief values without silently rewriting them. |
| FR-1.4 | The agent must summarize the Brief into a design rubric covering hierarchy, mood, audience fit, pacing, and must-avoid constraints. | The rubric is stored with the Brief and is available to the judge tier. |
| FR-1.5 | The pipeline must stop at G1 brief approval until the Maintainer approves the Brief or rejects it with notes. | No Styleframes job starts while G1 brief approval is pending or rejected. |
| FR-1.6 | The Brief must record exactly three duration fields: `duration_target_s`, `duration_min_s`, and `duration_max_s`. Each value must be within the 6 to 30 second product envelope, with minimum less than or equal to target and target less than or equal to maximum. | Validation before G1 brief approval rejects absent, extra, out-of-envelope, or incorrectly ordered duration values. |

### 5.2 Styleframes

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-2.1 | The pipeline must produce 2 to 3 treatment directions (proposed) for an approved Brief. | The Styleframes artifact lists each direction and its distinct design premise. |
| FR-2.2 | The pipeline must generate 3 to 4 static hero frames (proposed) for every treatment direction before production code is written. Production code means anything under the Remotion source tree for the Reel, and `build` must refuse to run until a G2 direction pick decision record exists for that Brief. | The manifest contains the required frame count per direction, no production render substitutes for a frame, and an early build attempt fails without modifying the Remotion source tree. |
| FR-2.3 | Each frame must be generated against the tokens and constraints in DESIGN.md. | The artifact records the DESIGN.md revision and token set used for generation. |
| FR-2.4 | Each frame artifact must record the generation prompt, parameters, source Brief identifier, and direction identifier. | A reviewer can inspect the recorded inputs for every frame. |
| FR-2.5 | Before G2 direction pick, every Styleframe must pass the static pre-check subset: safe zones, contrast, palette token compliance, and type token compliance. | The human sees only directions with a passing static pre-check report. |
| FR-2.6 | The treatment directions must differ on at least two named axes, such as type treatment, motion idea, composition, or color emphasis. | Each direction records its axes and how it differs from the alternatives. |
| FR-2.7 | The judge tier must rank the directions against the Brief rubric and return a rationale for each ranking. | A reproducible ranked list and rationale are stored before G2 direction pick. |
| FR-2.8 | The pipeline must stop at G2 direction pick until the Maintainer picks a direction or rejects the set with notes. | Animatic work cannot begin without one selected direction and its decision record. |

### 5.3 Animatic

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-3.1 | The pipeline must build a low-resolution prototype from the selected Styleframe direction in Remotion. | The Animatic manifest identifies the selected direction and Remotion entry point. |
| FR-3.2 | The Animatic target should be 540x960 at 12 fps (proposed). | Render metadata reports the required dimensions and frame rate. |
| FR-3.3 | The Animatic should render in under 60 seconds (proposed) on the Maintainer's reference machine recorded in PRODUCT.md, using a cold cache and the default fixture. | A timed render records the machine, cache state, fixture, and elapsed wall time. |
| FR-3.4 | Before G3 animatic approval, the Animatic must run the Animatic preview subset: render without error, duration within the Brief bounds, safe-zone checks scaled to the Animatic resolution, and Clarify quote and attribution checks. Contrast and token compliance are deferred to Final Render. | G3 animatic approval shows the preview result, known limitations, and a timing summary with per-phase start, gate-presented, human-decided, and completed timestamps. |
| FR-3.5 | The Animatic must represent the intended text hierarchy, timing, transitions, and motion vocabulary before Final Render. | The Maintainer can assess the complete sequence without relying on unrendered assumptions. |
| FR-3.6 | The pipeline must stop at G3 animatic approval until the Maintainer approves the Animatic or rejects it with notes. | Final Render cannot start while G3 animatic approval is pending or rejected. |

### 5.4 Final Render

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-4.1 | The Final Render must be exactly 1080x1920. Frame rate defaults to 30 fps (proposed), and Instagram accepts up to 60 fps. An alternative frame rate must be recorded in the Brief and approved at G1 brief approval. | Render metadata confirms exact dimensions and either the default frame rate or the approved Brief value. |
| FR-4.2 | The Final Render must be encoded as an H.264 MP4 suitable for Instagram ingestion. | Media inspection confirms the container, video codec, dimensions, frame rate, and duration. |
| FR-4.3 | Audit must verify that the rendered duration is between `duration_min_s` and `duration_max_s` inclusive. | The gauntlet reports the measured duration and both Brief bounds. |
| FR-4.4 | The pipeline must run per-candidate Audit and Clarify checks before presenting the single Final Render candidate for G4 ship approval. | A complete candidate gauntlet report with zero blocking failures is attached. |
| FR-4.5 | The pipeline must stop at G4 ship approval until the Maintainer approves the Final Render or rejects it with notes. | A rejected candidate cannot be labeled publishable. |

### 5.5 Context files

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-5.1 | The agent must read PRODUCT.md and DESIGN.md at every phase. | Each phase record includes the context file revisions read by the agent. |
| FR-5.2 | DESIGN.md must be the only source of truth for production palette and type tokens. | Generated code and render metadata reference DESIGN.md tokens rather than phase-local replacements. |
| FR-5.3 | PRODUCT.md must define product-level constraints, output intent, workflow context, and the Maintainer's reference machine. | A clean run can be explained from PRODUCT.md, DESIGN.md, the Brief, and phase artifacts. |
| FR-5.4 | A context file change must invalidate artifacts that depend on the changed rules. | The pipeline applies the stale behavior in FR-7.6 before regeneration. |

### 5.6 Fonts

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-6.1 | The repository must provide a documented `fonts/` directory convention, and `fonts/` must be gitignored. | Repository inspection shows the ignore rule and onboarding documentation. |
| FR-6.2 | Local setup documentation must explain how the Maintainer installs required fonts without committing licensed font files. | A new Maintainer can identify the required font names, locations, and licensing responsibility. |
| FR-6.3 | Rendering must support `licensed` mode, where required fonts are present and artifacts may be publishable, and `fallback` mode, where open fallback fonts are used only for tests and artifacts may never be publishable. A licensed-mode build must fail loudly when a required font is missing. | The artifact records its font mode, and a missing-font failure names the font and remediation path. |
| FR-6.4 | CI must render in fallback mode without licensed local fonts, and G4 ship approval must reject every fallback-mode artifact. | A clean CI run passes in fallback mode, while a fallback artifact cannot receive G4 ship approval. |

### 5.7 Artifact lifecycle

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-7.1 | Every phase artifact must have a stable identifier and a status of `pending`, `approved`, `rejected`, or `stale`. A later phase may consume only the approved artifact from the immediately preceding phase. | The run index resolves Brief, direction, frame, render, and gate decision identifiers and rejects an invalid transition. |
| FR-7.2 | Every artifact must record source identifiers, context revisions, outputs, decisions, findings, command exit state, and font mode. A failed command must not produce a successful artifact. | The artifact manifest and command record contain the required fields and preserve failure state. |
| FR-7.3 | Rerunning a phase must create a new revision, preserve the prior revision, and reuse generated output only when recorded inputs and context revisions are unchanged. | Revision history supports comparison and rejects reuse after an input change. |
| FR-7.4 | The artifact index must distinguish source inputs, generated intermediates, rejected revisions, and the final delivery artifact, and must locate the exact files used for review. | An index lookup resolves every referenced artifact and its category. |
| FR-7.5 | Final provenance must connect the publishable MP4 to its approved Brief, selected direction, Animatic, context revisions, font mode, gauntlet report, process review, and G4 ship approval. | Missing provenance or fallback font mode blocks the publishable label. |
| FR-7.6 | When an artifact becomes stale, every downstream gate approval that depended on it must return to pending before regeneration. Dependencies are Brief -> Styleframes -> Animatic -> Final Render, while DESIGN.md and PRODUCT.md feed all phases. | A context or upstream artifact change immediately marks dependents stale and resets affected approvals. |

### 5.8 Model routing

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-8.1 | Fable must orchestrate the workflow and integrate outputs. | Each run identifies Fable as orchestrator and records delegated tasks and integrated results. |
| FR-8.2 | Opus subagents must handle architecture, design-system, and evaluation design tasks, with reasoning effort stated per task. | Delegation records name the domain, model, effort, brief, and returned findings. |
| FR-8.3 | luna must handle spec-clear bulk work. sol must handle adversarial review and judgment-heavy implementation. | Task records show routing consistent with the work classification. |
| FR-8.4 | Every substantive artifact must receive isolated dual review from one sol reviewer and one Opus reviewer. Both receive the identical brief and return findings only, classified P0 to P3. | Review records prove isolation, identical inputs, reviewer identity, and separate findings. |
| FR-8.5 | A substantive artifact is any planning document, DESIGN.md or PRODUCT.md change, gauntlet check, composition or template, or skill instruction change. Unresolved P0 process findings block the gate fed by that artifact. | Gate state remains pending while a relevant P0 finding is unresolved. |

### 5.9 Skill command surface

| ID | Requirement | Acceptance evidence |
| --- | --- | --- |
| FR-9.1 | `init` must create PRODUCT.md, DESIGN.md, and `gauntlet.config`. | A new workspace contains all three validated files. |
| FR-9.2 | `visualize` must create the Brief and Styleframes. `build` must create the Animatic and Final Render. | Command manifests identify only the assigned phase artifacts. |
| FR-9.3 | `gauntlet` must run all checks applicable to its target. `maintain` must regenerate after context changes and enforce stale handling. | Reports show the required check scope, invalidation, and regenerated revisions. |
| FR-9.4 | Each gate decision must be a small Markdown or JSON record containing decider, timestamp, artifact revision, decision, and notes. | Records for G1 brief approval, G2 direction pick, G3 animatic approval, and G4 ship approval validate against the decision contract. |
| FR-9.5 | The Forker's supported customization boundary is PRODUCT.md, DESIGN.md, `gauntlet.config`, and fonts. Pipeline code is not intended for Forker modification. | Forker setup completes through supported files without pipeline code changes. |

## 6. HITL gates as explicit requirements

| ID and name | Human sees | Human action | Artifact that crosses | Gate rule |
| --- | --- | --- | --- | --- |
| G1 brief approval | The structured Brief, design rubric, duration and length validation, and warnings. | The Maintainer approves or rejects with notes. | An approved Brief and rubric cross into Styleframes. | No automated tier may approve G1 brief approval. |
| G2 direction pick | Pre-checked, ranked Styleframe directions, 3 to 4 frames per direction (proposed), prompts, parameters, divergence axes, and judge rationale. | The Maintainer picks one direction or rejects the set with notes. | The selected direction and decision record cross into Animatic. | The judge tier may rank but may not pick or approve. |
| G3 animatic approval | The Animatic, Animatic preview result, per-phase timing summary, and known limitations. | The Maintainer approves or rejects with notes. | The approved Animatic specification crosses into Final Render. | The judge tier is optional if multiple Animatics exist and may rank but not approve. |
| G4 ship approval | The single Final Render candidate, complete gauntlet report, provenance, and process review findings. | The Maintainer approves publication or rejects with notes. | The approved H.264 MP4 and provenance cross into delivery. | No judge ranking is required, and no automated tier may approve. |

The pipeline must make the pending gate and required human action visible in every phase record. Rejection notes must link to the next revision. Approval must identify the decider, artifact revision, decision time, and notes. No automated tier may convert a recommendation into human approval.

The gate interface must present blocking findings before advisory findings, show the exact artifact revision, and prevent approval of stale revisions. Stale status resets dependent approvals to pending immediately, before regeneration, as defined by FR-7.6.

## 7. Eval requirements

### 7.1 Mechanical tier, the gauntlet

Audit and Clarify run against each candidate before G4 ship approval. Every Audit and Clarify check is blocking unless explicitly listed as advisory. A gauntlet pass means zero blocking failures. Harden is a versioned regression fixture suite that runs against the template or composition, not each candidate. Harden must run in CI and whenever a composition, template, DESIGN.md, or gauntlet code changes.

| Check | Tier | Disposition | Required behavior |
| --- | --- | --- | --- |
| Render integrity | Audit | Blocking | Render without error at exactly 1080x1920 and satisfy the frame-rate rule in FR-4.1. |
| Duration | Audit | Blocking | Measure rendered duration and require it to fall between `duration_min_s` and `duration_max_s` inclusive. |
| Safe zones | Audit | Blocking | On every sampled frame, the bounding box of every rendered text glyph must exclude the bottom 250 px, top 220 px, and left and right 64 px (all proposed). Values live only in `gauntlet.config`. Animatic preview scales them to its resolution. |
| Contrast | Audit | Blocking | For every frame where text is visible at full opacity, sample the background behind each glyph box. Report the minimum ratio between text color and that sampled background, and require at least 4.5:1 for body text and 3:1 for text 48 px or larger (all proposed). |
| Design tokens | Audit | Blocking | Palette and type usage must comply with DESIGN.md tokens. Report unapproved local values. |
| Quote fidelity | Clarify | Blocking | Quote text must match the Brief after only permitted presentation transforms: straight to curly quotes, straight to typographic apostrophe, line breaking, hyphenation off, and optional trailing period removal. The artifact records every applied transform. Any other change is a mismatch. |
| Attribution fidelity | Clarify | Blocking | Attribution must match the Brief after only the permitted, recorded presentation transforms and must not gain unsupported claims or punctuation. |
| Typography hygiene | Clarify | Blocking | Require curly quotation marks where specified, typographic apostrophes, no fake small caps, and no double spaces. |
| Orphan check | Clarify | Advisory | Report an avoidable single-word final line when a compliant alternative is available. |
| Boundary fixtures | Harden | Blocking in CI and on listed changes | Use configured 12-character and 300-character bounds (proposed) plus a long attribution. Bounds are Unicode code points and come from `gauntlet.config`. |
| Text-system fixtures | Harden | Blocking in CI and on listed changes | Test multi-line wrapping, diacritics and unusual glyphs, and explicit emoji handling. |

### 7.2 Judge tier

The judge tier must rank divergent candidates against the Brief rubric before the human sees them at G2 direction pick, and may do so at G3 animatic approval if multiple Animatics exist. It must return a ranked list, rationale for every candidate, and relevant uncertainty. It does not rank at G4 ship approval.

Each judge artifact must record the model identifier, prompt version, rubric version, candidate identifiers, temperature, seed where supported, and other relevant generation settings. A reviewer rerun with identical inputs must reproduce the same top-ranked candidate (proposed). Judge evidence is advisory and cannot approve a gate, select a direction, or bypass a blocking mechanical failure.

### 7.3 Process tier

Substantive artifacts defined by FR-8.5 must receive the isolated dual review in FR-8.4. Reviewers must probe edge cases, security concerns, content fidelity, and architectural regressions. Findings must include evidence, impact, recommended disposition, reviewer identity, and P0, P1, P2, or P3 severity. P0 blocks, P1 should be fixed, P2 is nice-to-have, and P3 is a nit.

The review record must preserve disagreements. Reviewers must compare the assembled change with the Brief, selected Styleframe, and DESIGN.md rules. A clean process review cannot override a failed gate or mechanical check, and unresolved P0 findings block the relevant gate.

## 8. Success metrics

A standard quote contains 40 to 160 Unicode code points. Active time and wall time must be reported separately. Trend claims require at least four weekly cycles. The following M0 targets are proposed and must be measured from recorded timestamps and decisions.

| Metric | Proposed target and interpretation |
| --- | --- |
| Brief to publishable MP4 median time | Under 45 minutes (proposed) for a standard quote, measured from Brief creation to G4 ship approval as active time and wall time. |
| Gate rejection rate | A downward trend (proposed) at each gate, reported separately after at least four weekly cycles. |
| Gauntlet first-pass rate | At least 80 percent (proposed) of Final Render candidates have zero blocking failures on their first complete Audit and Clarify run. |
| Rework loops per Reel | Median of two or fewer rejected phase revisions (proposed), retaining phase and rejection reason. |
| Forker setup time | Under 30 minutes (proposed) from clone to first Animatic through supported customization files. |

The Maintainer should review metrics after each weekly cycle. The review must distinguish generation, active work, human decision delay, rendering, and failed-check rework. Missing timestamps or decisions invalidate the measure. Initial cycles establish a baseline, and trend claims begin only after four weekly cycles. Target revisions must preserve the prior value and rationale.

## 9. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Remotion API churn can break rendering or change output behavior. | Pin the supported Remotion version, keep a small render contract suite, and review upgrades as explicit Contributor changes. |
| Instagram specifications can change, including safe zones, duration, or accepted encoding details. | Keep output constraints in `gauntlet.config`, run media inspection, and review platform assumptions before each milestone. |
| Font licensing can block reproducible builds or leak licensed files. | Never commit licensed fonts. Document local installation, gitignore `fonts/`, use fallback mode in CI, and block fallback artifacts at G4 ship approval. |
| Judge drift or model deprecation can change rankings. | Record model and prompt versions, retain judge outputs, test reproducibility, and require human gate decisions. |
| Image generation quality can vary between Styleframe runs. | Preserve prompts and parameters, generate divergent directions, and require the Maintainer to choose the target image before code. |
| Usage promotion ending can make generation costs unpredictable. | Record usage by phase, keep generation counts bounded by the Brief workflow, and define a low-cost fallback for local iteration. |

The pipeline must surface a recoverable error when an external generation or rendering service is unavailable. The error must name the affected phase, preserve completed artifacts, and identify whether retrying is safe. A transient failure must not silently create a direction or replace an approved decision.

## 10. Open questions

| Question | Decision needed for M0 |
| --- | --- |
| Which Styleframe image generation backend should be the supported default? | Select a backend based on output quality, reproducibility, licensing, and local or hosted access. Until selected, the artifact contract remains backend-neutral. |
| Does the Animatic need audio? | Decide whether M0 is silent by default or supports a temporary audio track. The current requirement is visual timing without required audio. |
| Are captions or subtitles in scope? | Decide whether they are part of the quote graphic or a separate deliverable. M0 treats the quote and attribution as the only required text. |
| Which judge model should be used? | Select a model and version after evaluating rubric adherence, reproducibility, cost, and review usefulness. The judge interface must remain replaceable. |
