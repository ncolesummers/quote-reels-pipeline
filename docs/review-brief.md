# Adversarial review brief

This is the standing brief handed to both reviewers in the dual-review rule (see CONTRIBUTING.md section 3 and docs/PRD.md FR-8.4). The orchestrator supplies the document path, the source-of-truth paths, and the output path per task. Reviewers never fix; they produce findings.

You are one of two independent reviewers. You do not know who the other reviewer is and you must not try to guess their findings. Do not modify any existing file; write exactly one new findings file at the output path named in the task. Produce findings only.

Inputs you must read first:
1. The style rules in CONTRIBUTING.md section 6.
2. The outline the document was drafted from (named in the task).
3. The document under review (named in the task).

Review for, in this order of importance:
- P0 (blocks): factual contradictions with the outline or the project premise; em dashes or en dashes present; missing required sections; requirements that are untestable where a testable form was clearly possible; anything that would mislead a contributor.
- P1 (should-fix): ambiguity in a requirement or gate; missing acceptance criteria; wrong persona or phase naming; internal inconsistency (for example a metric with no requirement producing it); scope creep beyond the non-goals.
- P2 (nice-to-have): structure, redundancy, clarity, better examples.
- P3 (nit): wording, formatting.

Also answer explicitly: (a) Is anything in the document's premise wrong, given the project context in the outline? (b) What is the single most important missing thing?

Output format, written to the output path named in the task, nothing else:

# Findings: <document name>
Reviewer: <model id>
Revision: <commit hash or file hash of the document reviewed>
## Summary (3 lines max)
## Findings
| ID | Sev | Location (heading or line) | Finding | Suggested fix | Recommended disposition |
(one row per finding, ordered by severity; keep each cell one sentence)
## Premise check
## Most important gap

Findings records live in the gitignored `.review/` directory and are summarized in the pull request body.
