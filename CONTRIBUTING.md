# Contributing

This project is maintained solo, and contributions are welcome. This document is mostly about how work is routed and reviewed because much of the work is done by agents under human direction. The Maintainer owns the final judgment at every human gate.

## 1. The phase workflow and where the gates live

Work moves through four phases, in this order: Brief, Styleframes, Animatic, Final Render.

- G1 is brief approval. The Maintainer approves or rejects the structured Brief and rubric.
- G2 is direction pick. The Maintainer selects one Styleframe direction or rejects the set.
- G3 is animatic approval. The Maintainer approves or rejects the Animatic.
- G4 is ship approval. The Maintainer approves publication of the single Final Render candidate or rejects it.

Human gates are never automated. A judge may rank candidates, and mechanical checks may block a candidate, but no automated tier may convert a recommendation into human approval. The pending gate and required human action must remain visible in each phase record. Approval identifies the decider, artifact revision, decision time, and notes. Rejection notes link to the next revision, and stale revisions cannot be approved.

See the [user journey](docs/USER-JOURNEY.md) for the workflow context. Nothing is runnable at M0. The planned skill command surface is:

`init` lands at M2 and creates PRODUCT.md, DESIGN.md, and `gauntlet.config`.

`visualize` lands at M2 and creates the Brief and Styleframes.

`build` lands in two parts: the Animatic path at M2 and the Final Render path at M3.

`gauntlet` lands at M3 and runs checks applicable to its target.

`maintain` lands at M2 and regenerates after context changes while enforcing stale handling.

## 2. Orchestration and model routing policy

Fable is the orchestrator. Fable plans, decomposes, routes, and integrates while staying lean. Subagents receive narrow briefs and return only a structured artifact.

Opus subagents handle architecture, design-system decisions, evaluation design, and anything needing deep reasoning. State reasoning effort explicitly for each task. Use high effort for architecture and evaluation design, and lower effort for routine synthesis.

Codex work is routed through the `codex` Claude Code plugin, using `/codex:rescue` or the `codex:codex-rescue` subagent. Version 1.0.6 was verified on 2026-08-22. The subagent is a forwarder that runs `node "${CLAUDE_PLUGIN_ROOT}/scripts/codex-companion.mjs" task ...`, which drives the Codex app-server. It does not call `codex exec` or inspect the repository, so every prompt must include full file paths.

Available flags are `--model <id>`, `--effort none|minimal|low|medium|high|xhigh`, `--fresh`, `--resume`, `--background`. Any model id passes through, and `spark` aliases to `gpt-5.3-codex-spark`. Model and effort remain unset unless the request names them, so every routed task must state both. This project chooses `gpt-5.6-luna` and `gpt-5.6-sol`; those choices are not plugin limitations, and both were confirmed by dry run.

Codex runs in a workspace-write sandbox and can write only inside the repository. Reviewers write findings to the gitignored `.review/` directory. Do not describe a review task as read-only because the forwarder then omits write access and the findings file is not written. Say "write exactly one new file, modify nothing else." After review, the orchestrator verifies that `git status` shows no tracked changes. If a findings file is missing, recover the raw output from `~/.claude/plugins/data/codex-openai-codex/state/<project>/jobs/<job>.json`.

luna is for bulk and simple implementation with a clear specification, including scaffolding, drafting from an approved outline, mechanical transformations, and boilerplate. Use luna by default when ambiguity is low.

sol is for adversarial review and implementation that needs real judgment. Use Opus for deep reasoning tasks, and use the human route for decisions that require human authority.

Issues and backlog items use these routing tags: `route:luna`, `route:sol`, `route:opus`, and `route:human`. The Maintainer assigns the implementation route at triage. A routing tag never replaces the mandatory dual review.

| Task type | Route | Effort |
| --- | --- | --- |
| Clear scaffolding, boilerplate, or mechanical transformation | luna | low or minimal |
| Drafting from an approved outline | luna | low or medium |
| Architecture or evaluation design | Opus | high |
| Design-system decision | Opus | high |
| Judgment-heavy implementation | sol | medium or high |
| Adversarial review | exactly one isolated sol and one isolated Opus reviewer | high |
| Product or human-gate decision | human | not applicable |

Usage is currently abundant. Bias toward parallelism and thoroughness, and revisit this policy if usage conditions change.

### Worked invocations

Draft spec-clear work with luna:

```text
/codex:rescue --model gpt-5.6-luna --effort medium --fresh Draft <absolute path> following <absolute outline path>; zero em dashes; reply with a 3-line summary.
```

Run the sol review:

```text
/codex:rescue --model gpt-5.6-sol --effort high --fresh Review task. You need write access for exactly one new file inside the project: <repo>/.review/<name>-review-sol.md. Do not modify any other file. Follow <repo>/docs/review-brief.md ... Reply with counts per severity and the full findings table.
```

Run the Opus review with the Claude Code Agent tool:

```text
Agent type: general-purpose
Model: opus
Prompt: Review task. Use high reasoning effort. Write exactly one new file: <repo>/.review/<name>-review-opus.md. Do not modify any other file. Follow <repo>/docs/review-brief.md with the same brief given to sol. Reply with counts per severity and the full findings table.
```

Separate findings live in `.review/`. Fable, as orchestrator, merges and deduplicates them into the resolution record and PR summary.

## 3. Adversarial dual review (standing rule)

Every substantive artifact receives isolated dual review. A substantive artifact is any planning document, DESIGN.md or PRODUCT.md change, gauntlet check, composition or template, or skill instruction change.

Every substantive artifact receives exactly one isolated sol reviewer and one isolated Opus reviewer. Any other pairing requires a recorded exception in the review record with the reason. "Isolated" means two separate subagent contexts launched in parallel with the identical brief, and neither prompt mentions the other reviewer's output. Reviewers return findings only and probe edge cases, security concerns, content fidelity, and architectural regressions.

Reviewers compare the assembled change with the Brief, selected Styleframe, and DESIGN.md rules.

Use these severities:

- P0 blocks the relevant gate.
- P1 should be fixed.
- P2 is nice-to-have.
- P3 is a nit.

The canonical brief lives at `docs/review-brief.md`. Review records live in `.review/` locally and are summarized in the PR body.

Use this canonical review record template:

```text
Document and exact revision: <path and commit hash or file hash>
Reviewer identity: <model id>
Summary: <concise assessment>

| ID | Sev | Location | Finding | Suggested fix | Recommended disposition |
| --- | --- | --- | --- | --- | --- |
| <id> | <P0-P3> | <location> | <evidence, impact, and finding> | <fix> | <disposition> |

Premise check: <result>
Most important gap: <answer>
```

P0 and P1 findings must be fixed or explicitly waived by the Maintainer with a reason in the PR body. P2 and P3 findings are listed as open. Preserve reviewer disagreements; the higher severity governs until the Maintainer rules. If a fix materially changes a substantive artifact, re-review the changed sections, though a full rerun is not required.

A clean process review cannot override a failed gate or mechanical check. Unresolved P0 process findings block the relevant gate.

## 4. Running the gauntlet locally

The local gauntlet commands are placeholders until M3:

```sh
npm run gauntlet
npm run gauntlet:harden
npm run gauntlet -- --font-mode fallback
```

Audit and Clarify run against each candidate before G4 ship approval. Every Audit and Clarify check is blocking unless explicitly listed as advisory. A gauntlet pass means zero blocking failures.

Harden is a versioned regression fixture suite that lands with CI at M3. It runs against the template or composition, not each candidate. At M3, CI runs Harden in fallback font mode on every pull request and when a composition, template, DESIGN.md, or gauntlet code changes.

The report must show the target, checks run, blocking and advisory disposition, measured values, failures, and font mode. Blocking failures prevent the candidate from crossing its gate. Advisory findings remain visible for review but do not make the gauntlet fail unless the check is explicitly changed to blocking.

See [PRD section 7.1](docs/PRD.md#71-mechanical-tier-the-gauntlet) for the mechanical tier requirements.

## 5. Font licensing policy

Bring your own licensed fonts. Never commit font binaries. The `fonts/` directory is gitignored, and setup guidance belongs in [fonts/README.md](fonts/README.md).

Licensed mode requires the required fonts to be present. A licensed-mode build fails loudly when a required font is missing, naming the font and remediation path. Licensed-mode artifacts may be publishable after the other requirements pass.

Fallback mode uses open fallback fonts for tests only. Fallback artifacts may never be publishable, and G4 ship approval rejects every fallback-mode artifact. CI must render in fallback mode without licensed local fonts.

A pull request that adds font binaries is closed. Contributors should document required font names, local locations, and licensing responsibility without placing licensed files in the repository.

## 6. Commit and PR conventions

Use branch names in the form `m<N>/<short-topic>`, for example `m1/design-tokens`.

Use Conventional Commit prefixes:

- `feat` for product features.
- `fix` for corrections.
- `docs` for documentation.
- `eval` for gauntlet or judge changes.
- `skill` for agent skill changes.
- `chore` for maintenance.

When an agent contributes, add a co-author trailer naming the agent harness and model used. Examples:

```text
Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>
Co-Authored-By: Codex gpt-5.6-luna <noreply@openai.com>
```

Every pull request body must include:

- The story or issue link.
- The HITL gates touched.
- The routing used.
- Eval impact, including gauntlet checks added or changed and Harden fixtures updated.
- A dual-review findings summary, including any open P2 or P3 findings, or the statement: no substantive artifact changed.
- The local gauntlet result and font mode used. Until the gauntlet exists at M3, write "not yet available".

Everything lands through a pull request, including the Maintainer's own work. Use squash merge.

Use Markdown for all documentation. Do not use em dashes or en dashes in any file. A lint check for these characters is planned at M3.

## 7. Issue templates

Use the [user story template](.github/ISSUE_TEMPLATE/user-story.md) for proposed work and the [bug report template](.github/ISSUE_TEMPLATE/bug-report.md) for defects.

Bug reports use the project severity scheme:

- P0 blocks.
- P1 should-fix.
- P2 nice-to-have.
- P3 nit.

Complete the template's artifact id and revision fields and its blocking or advisory disposition field. Link follow-up work to the relevant issue and preserve the original decision context.
