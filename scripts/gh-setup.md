# GitHub repository setup

This document describes `scripts/gh-setup.sh`. The script is idempotent where possible, and every value is reviewable here before running it. It does not open a pull request or force-push anything.

## Repository values

- Repo name: `quote-reels-pipeline` (owner: the user's GitHub account, detected with `gh api user`).
- Visibility: public.
- About description: "Agent-driven Remotion pipeline for animated quote Reels: brief, styleframes, animatic, render, with human gates and a mechanical pre-ship gauntlet."
- Topics: `remotion`, `instagram-reels`, `agent-skills`, `motion-design`, `ai-workflow`, `claude-code`, `design-thinking`, `llm-as-judge`
- Issues enabled, wiki disabled, projects disabled, discussions off for now.
- Default branch `main`. Squash merge only, delete branch on merge.

Labels created or updated by the script:

| Label | Color | Description |
| --- | --- | --- |
| `story` | `0E8A16` | New product or pipeline work |
| `bug` | `D73A4A` | Something is not working |
| `needs-triage` | `FBCA04` | Needs maintainer review |
| `route:luna` | `1D76DB` | Route to luna for bulk or spec-clear work |
| `route:sol` | `5319E7` | Route to sol for adversarial review |
| `route:opus` | `B60205` | Route to Opus for deep reasoning |
| `route:human` | `0052CC` | Requires human judgment or approval |
| `P0` | `B60205` | Blocks work |
| `P1` | `D93F0B` | Should fix |
| `P2` | `FBCA04` | Nice to have |
| `P3` | `C5DEF5` | Low priority nit |
| `eval` | `006B75` | Evaluation or quality work |
| `skill` | `7057FF` | Skill or instruction work |
| `m0` | `F9D0C4` | M0 repo and planning |
| `m1` | `F9D0C4` | M1 brand context and Remotion skeleton |
| `m2` | `F9D0C4` | M2 skill funnel: brief, styleframes, animatic |
| `m3` | `F9D0C4` | M3 mechanical gauntlet as CI |
| `m4` | `F9D0C4` | M4 judge tier and dual-review integration |
| `m5` | `F9D0C4` | M5 polish, templates, first release |

The script applies branch protection to `main`: pull requests are required, zero required reviews is allowed for a solo maintainer, and status checks are left unset until CI exists at M3. Add the exact CI check names when that gate becomes available.

## Runbook

1. Prerequisites: run `gh auth status` and confirm the local repository has the intended initial commit and `main` branch.
2. Create the repository from the local directory.
3. Set the description and topics.
4. Create or update the labels.
5. Apply repository settings and branch protection.
6. Push `main` as part of repository creation when the remote does not exist.
7. Open the M0 PR separately. This script deliberately does not create it.

## Browser checklist

- Confirm the repository is public and owned by the expected account.
- Confirm the About description and all topics.
- Confirm Issues is enabled, Wiki and Projects are disabled, and Discussions is off.
- Confirm `main` is the default branch.
- Confirm squash merge is enabled, merge commits and rebase merges are disabled, and merged branches are deleted.
- Confirm all labels have the expected names, colors, and descriptions.
- Confirm `main` requires a pull request and currently has zero required approvals.
- When CI exists at M3, configure the exact required status checks on `main`.
- Open and review the M0 PR manually.
