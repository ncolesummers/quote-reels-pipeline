# Backlog

Status: Draft v0.2, M0, revised after dual review

This backlog seeds stories for M1 and M2. IDs are provisional and become GitHub issue numbers. Routing tags are `route:luna`, `route:sol`, `route:opus`, and `route:human`. Substantive artifacts always receive isolated sol and Opus review; Routing records only implementation.

## M1 stories

### B-M1-01: Design the PRODUCT.md outline
- Story: As the Maintainer, I want an expert PRODUCT.md outline, so that its constraints and context are coherent before drafting.
- PRD: FR-5.1, FR-5.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:opus, design the outline with high effort
- Acceptance criteria:
  - [ ] A recorded outline covers output intent, workflow context, constraints, and the reference machine.
  - [ ] It distinguishes PRD facts from proposed targets.
- Depends on: none
### B-M1-02: Draft PRODUCT.md
- Story: As the Maintainer, I want PRODUCT.md drafted from the outline, so that every phase has an honest product target.
- PRD: FR-5.1, FR-5.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, draft from the recorded outline with medium effort
- Acceptance criteria:
  - [ ] PRODUCT.md states the 9:16 Reel intent, workflow context, and supported constraints.
  - [ ] It makes no claims absent from the PRD.
- Depends on: B-M1-01
### B-M1-03: Record the reference machine
- Story: As the Maintainer, I want PRODUCT.md to record my reference machine, so that timing claims have a named environment.
- PRD: FR-5.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, record supplied machine facts with low effort
- Acceptance criteria:
  - [ ] PRODUCT.md identifies the machine context used for timed renders.
  - [ ] No unsupported performance metric is presented as shipped behavior.
- Depends on: B-M1-02
### B-M1-04: Approve PRODUCT.md
- Story: As the Maintainer, I want to approve PRODUCT.md, so that implementation begins from accepted product context.
- PRD: FR-5.1, FR-5.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:human, record the product context decision
- Acceptance criteria:
  - [ ] Approval or rejection is recorded in DECISIONS.md or the pull request.
  - [ ] The note identifies the PRODUCT.md revision and known limitations.
- Depends on: B-M1-03
### B-M1-05: Design the DESIGN.md outline
- Story: As the Maintainer, I want an expert design-system outline, so that the fixed brand language is coherent before drafting.
- PRD: FR-5.1, FR-5.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:opus, design the outline with high effort
- Acceptance criteria:
  - [ ] A recorded outline covers palette, type, motion vocabulary, and pacing tokens.
  - [ ] It makes DESIGN.md authoritative for production palette and type tokens.
- Depends on: B-M1-04
### B-M1-06: Draft DESIGN.md
- Story: As the Maintainer, I want DESIGN.md drafted from the outline, so that every Reel uses a coherent visual language.
- PRD: FR-5.1, FR-5.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, draft from the recorded outline with medium effort
- Acceptance criteria:
  - [ ] DESIGN.md defines palette, type, motion vocabulary, and pacing tokens.
  - [ ] It states that production palette and type tokens are authoritative.
- Depends on: B-M1-05
### B-M1-07: Name type roles and fallbacks
- Story: As the Maintainer, I want DESIGN.md to name type roles and fallbacks, so that typography is reproducible.
- PRD: FR-5.2, FR-6.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, fill the approved type contract with medium effort
- Acceptance criteria:
  - [ ] DESIGN.md names the Butterick faces and Berkeley Mono roles.
  - [ ] It names open fallback fonts and exposes their roles to fonts/README.md.
- Depends on: B-M1-06
### B-M1-08: Approve DESIGN.md
- Story: As the Maintainer, I want to approve DESIGN.md, so that render code consumes only an accepted brand system.
- PRD: FR-5.1, FR-5.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:human, record the design-system decision
- Acceptance criteria:
  - [ ] Approval or rejection is recorded in DECISIONS.md or the pull request.
  - [ ] The note identifies the DESIGN.md revision and known limitations.
- Depends on: B-M1-07
### B-M1-09: Define gauntlet configuration
- Story: As the Contributor, I want one versioned configuration, so that later validation reads one source of bounds and check values.
- PRD: FR-1.2, PRD section 7.1
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, create bounded configuration with low effort
- Acceptance criteria:
  - [ ] gauntlet.config contains FR-1.2 quote bounds and PRD section 7.1 safe zones and contrast values.
  - [ ] The file identifies its version and has no duplicate source of truth.
  - [ ] Validation behavior is explicitly deferred to M2.
- Depends on: none
### B-M1-10: Create the Remotion skeleton
- Story: As the Maintainer, I want a minimal Remotion skeleton, so that later phases have a stable render entry point.
- PRD: FR-5.1, FR-5.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, implement clear scaffolding with low effort
- Acceptance criteria:
  - [ ] The project has a Remotion entry point and placeholder composition.
  - [ ] The composition reads approved context through the documented boundary.
- Depends on: B-M1-04, B-M1-08
### B-M1-11: Render the placeholder composition
- Story: As the Maintainer, I want a 1080x1920 placeholder, so that the render contract can be exercised early.
- PRD: FR-5.1, FR-5.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, implement the bounded placeholder with low effort
- Acceptance criteria:
  - [ ] A render command produces a 1080x1920 media artifact using DESIGN.md-derived tokens.
  - [ ] Every render or phase record stores exact PRODUCT.md and DESIGN.md commit hashes or file hashes.
- Depends on: B-M1-10
### B-M1-12: Enforce token-only styling
- Story: As the Contributor, I want compositions to reject local palette and type literals, so that DESIGN.md remains authoritative.
- PRD: FR-5.2
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:sol, implement token enforcement with medium effort
- Acceptance criteria:
  - [ ] A lint or test fails when a composition contains a local color or font literal.
  - [ ] It passes when all values come from DESIGN.md-derived tokens.
  - [ ] The passing result is recorded as M1 exit evidence.
- Depends on: B-M1-08, B-M1-11
### B-M1-13: Load licensed and fallback fonts
- Story: As the Maintainer, I want licensed and fallback modes, so that local output uses licensed fonts while CI stays runnable.
- PRD: FR-6.3, FR-6.4
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:sol, implement failure behavior with medium effort
- Acceptance criteria:
  - [ ] Licensed and fallback modes load the correct fonts and record their mode.
  - [ ] A missing licensed font fails loudly with its name and remediation path.
- Depends on: B-M1-08, B-M1-10
### B-M1-14: Document and walk through font installation
- Story: As the Maintainer, I want font setup verified on a clean machine, so that it works without committed binaries.
- PRD: FR-6.1, FR-6.2, FR-6.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:human, perform and record the clean-machine walkthrough
- Acceptance criteria:
  - [ ] fonts/README.md names fonts, locations, licensing responsibility, and the ban on committed binaries; fonts/ is gitignored.
  - [ ] A walkthrough without the fonts records the loud failure naming the missing file and success after installation.
- Depends on: B-M1-07, B-M1-13
### B-M1-15: Add fallback render CI
- Story: As the Contributor, I want fallback-mode CI, so that pull requests render without licensed local fonts.
- PRD: FR-6.3, FR-6.4
- HITL gates touched: none
- Substantive artifact: no
- Eval impact: none
- Routing: route:luna, add a clear workflow with low effort
- Acceptance criteria:
  - [ ] CI renders the placeholder in fallback mode without licensed files.
  - [ ] The workflow records or exposes the selected font mode.
- Depends on: B-M1-11, B-M1-13
### B-M1-16: Inspect rendered media
- Story: As the Maintainer, I want a media inspection check, so that M1 exit evidence proves the rendered output contract.
- PRD: FR-6.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: adds Audit check
- Routing: route:luna, implement ffprobe-based inspection with low effort
- Acceptance criteria:
  - [ ] The check reports container, codec, dimensions, frame rate, duration, and font mode.
  - [ ] M1 validation fails when a required value is wrong or absent.
- Depends on: B-M1-11, B-M1-12, B-M1-13

## M2 stories

### B-M2-01: Design the motion skill
- Story: As the Contributor, I want an expert command-surface design, so that implementation follows a coherent phase contract.
- PRD: FR-9.1, FR-9.2, FR-9.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:opus, design the command surface with high effort
- Acceptance criteria:
  - [ ] A recorded design defines init, visualize, build, maintain, and the later gauntlet command.
  - [ ] It maps commands to Brief, Styleframes, Animatic, and Final Render responsibilities.
- Depends on: none
### B-M2-02: Scaffold the motion skill
- Story: As the Contributor, I want SKILL.md to expose the approved commands and phase lock, so that the pipeline is reachable.
- PRD: FR-9.1, FR-9.2, FR-9.3
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, scaffold the approved design with medium effort
- Acceptance criteria:
  - [ ] SKILL.md documents init, visualize, build, and maintain in phase order, with gauntlet identified for M3.
  - [ ] An executable test proves `init` creates and validates PRODUCT.md, DESIGN.md, and gauntlet.config.
- Depends on: B-M1-10, B-M2-01
### B-M2-03: Implement the base artifact and decision contract
- Story: As the Contributor, I want a shared lifecycle contract, so that gates and commands preserve valid history.
- PRD: FR-7.1, FR-7.2, FR-7.3, FR-9.4
- HITL gates touched: G1, G2, G3
- Substantive artifact: yes
- Eval impact: none
- Routing: route:sol, implement lifecycle invariants with high effort
- Acceptance criteria:
  - [ ] Tests reject invalid transitions and require source identifiers, context revisions, outputs, decisions, findings, command exit state, and font mode.
  - [ ] A failed command leaves the prior artifact intact and cannot create a successful artifact.
  - [ ] Changed inputs create a new revision while preserving the prior revision.
- Depends on: B-M2-02
### B-M2-04: Validate the Brief schema
- Story: As the Maintainer, I want a structured Brief, so that quote work begins with complete design context.
- PRD: FR-1.1, FR-1.3
- HITL gates touched: G1
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, implement a spec-clear schema with low effort
- Acceptance criteria:
  - [ ] It stores quote, attribution, mood, audience, constraints, must-avoid guidance, and explicit empty values.
  - [ ] Downstream artifacts preserve the supplied quote and attribution.
- Depends on: B-M2-03
### B-M2-05: Validate Brief length and duration
- Story: As the Maintainer, I want bounded Brief validation, so that invalid work cannot reach Styleframes.
- PRD: FR-1.2, FR-1.6
- HITL gates touched: G1
- Substantive artifact: yes
- Eval impact: none
- Routing: route:luna, implement PRD validation with low effort
- Acceptance criteria:
  - [ ] Quote length uses Unicode code points and gauntlet.config bounds.
  - [ ] Tests cover each duration field at 6 and 30, values outside both boundaries, and invalid ordering.
  - [ ] Exactly `duration_target_s`, `duration_min_s`, and `duration_max_s` are accepted; unknown fields are rejected.
- Depends on: B-M1-09, B-M2-04
### B-M2-06: Create the Brief rubric
- Story: As the Maintainer, I want a stored design rubric, so that Styleframes and judge output use the same criteria.
- PRD: FR-1.4
- HITL gates touched: G1
- Substantive artifact: yes
- Eval impact: changes judge rubric
- Routing: route:opus, design the rubric contract with high effort
- Acceptance criteria:
  - [ ] It covers hierarchy, mood, audience fit, pacing, and must-avoid constraints.
  - [ ] Judge input references stored Brief and rubric revisions.
- Depends on: B-M2-04
### B-M2-07: Implement G1 decision records
- Story: As the Maintainer, I want a G1 decision flow, so that Styleframes cannot start before approval.
- PRD: FR-1.5, FR-9.4
- HITL gates touched: G1
- Substantive artifact: no
- Eval impact: none
- Routing: route:luna, implement the gate contract with low effort
- Acceptance criteria:
  - [ ] A G1 record stores decider, timestamp, artifact revision, decision, and notes.
  - [ ] Pending or rejected G1 blocks generation; rejection notes link to the next Brief revision.
- Depends on: B-M2-03, B-M2-05, B-M2-06
### B-M2-08: Evaluate Styleframe backends
- Story: As the Maintainer, I want ADR-009 candidates evaluated, so that I can choose with evidence.
- PRD: FR-2.3, FR-2.4
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:opus, evaluate candidates with high effort
- Acceptance criteria:
  - [ ] Each candidate is tested against the prompt, DESIGN.md token, and 1080x1920 PNG contract.
  - [ ] Evidence covers quality, reproducibility, licensing, and access for every candidate.
- Depends on: B-M1-08, B-M2-07
### B-M2-09: Choose the Styleframe backend
- Story: As the Maintainer, I want to select the backend, so that generation uses a human-approved choice.
- PRD: FR-2.3, FR-2.4
- HITL gates touched: none
- Substantive artifact: yes
- Eval impact: none
- Routing: route:human, record the backend choice
- Acceptance criteria:
  - [ ] The choice changes ADR-009 status and preserves the evaluation evidence.
  - [ ] The decision identifies the backend and accepted trade-offs.
- Depends on: B-M2-08
### B-M2-10: Generate divergent Styleframes
- Story: As the Maintainer, I want divergent directions, so that I can choose a target before production code.
- PRD: FR-2.1, FR-2.2, FR-2.3, FR-2.4, FR-2.6
- HITL gates touched: G2
- Substantive artifact: yes
- Eval impact: none
- Routing: route:sol, implement generation and provenance with medium effort
- Acceptance criteria:
  - [ ] The artifact has 2 to 3 directions, 3 to 4 frames each, and at least two named divergence axes.
  - [ ] Each frame records DESIGN.md revision, token set, model id, prompt, parameters, seed where supported, Brief id, and direction id.
  - [ ] Failure preserves completed artifacts, names the phase, makes retry safe, and silently replaces no artifact or decision.
- Depends on: B-M2-09
### B-M2-11: Add the Styleframe static pre-check
- Story: As the Maintainer, I want Styleframes pre-checked, so that noncompliant directions are not presented.
- PRD: FR-2.5
- HITL gates touched: G2
- Substantive artifact: yes
- Eval impact: preview subset
- Routing: route:luna, implement preview checks with low effort
- Acceptance criteria:
  - [ ] Every frame is checked for safe zones, contrast, palette tokens, and type tokens.
  - [ ] A failing direction is withheld from G2.
- Depends on: B-M1-09, B-M2-10
### B-M2-12: Design the Opus judge rubric and prompt
- Story: As the Maintainer, I want an expert judge design, so that ranking is reproducible and advisory.
- PRD: FR-2.7
- HITL gates touched: G2
- Substantive artifact: yes
- Eval impact: changes judge rubric
- Routing: route:opus, design the judge with high effort
- Acceptance criteria:
  - [ ] A recorded design defines prompt, rubric, ranking, rationale, and uncertainty contracts.
  - [ ] It forbids the judge from selecting a direction or approving a gate.
- Depends on: B-M2-06
### B-M2-13: Add the minimum judge tier
- Story: As the Maintainer, I want a ranked Styleframe list, so that comparison does not surrender G2 authority.
- PRD: FR-2.7
- HITL gates touched: G2
- Substantive artifact: yes
- Eval impact: changes judge rubric
- Routing: route:luna, implement plumbing from the Opus design with medium effort
- Acceptance criteria:
  - [ ] It stores candidate identifiers, ranked list, rationale per candidate, and uncertainty.
  - [ ] It stores model id, prompt version, rubric version, temperature, and seed where supported.
  - [ ] The judge cannot select a direction or approve G2.
- Depends on: B-M2-11, B-M2-12
### B-M2-14: Implement G2 direction pick
- Story: As the Maintainer, I want a G2 direction pick, so that Animatic work starts only from my selection.
- PRD: FR-2.2, FR-2.8, FR-9.4
- HITL gates touched: G2
- Substantive artifact: no
- Eval impact: none
- Routing: route:luna, implement the phase lock with low effort
- Acceptance criteria:
  - [ ] The record stores decider, timestamp, artifact revision, selection or rejection, and notes.
  - [ ] Work is blocked without a human selection; an early build leaves the Remotion source tree unchanged.
- Depends on: B-M2-03, B-M2-10, B-M2-11, B-M2-13
### B-M2-15: Build the Animatic composition
- Story: As the Maintainer, I want a low-resolution Animatic, so that I can judge motion before Final Render.
- PRD: FR-3.1, FR-3.2, FR-3.3, FR-3.5
- HITL gates touched: G3
- Substantive artifact: yes
- Eval impact: none
- Routing: route:sol, implement the composition with medium effort
- Acceptance criteria:
  - [ ] The manifest identifies the direction and entry point; render metadata reports 540x960 at 12 fps.
  - [ ] The sequence represents hierarchy, timing, transitions, and motion vocabulary, with a cold-cache timed render.
  - [ ] Failure preserves completed artifacts, names the phase, makes retry safe, and silently replaces no artifact or decision.
- Depends on: B-M2-14
### B-M2-16: Add the Animatic preview subset
- Story: As the Maintainer, I want Animatic preview evidence, so that G3 exposes its known quality and limits.
- PRD: FR-3.4
- HITL gates touched: G3
- Substantive artifact: yes
- Eval impact: preview subset
- Routing: route:luna, implement preview checks with low effort
- Acceptance criteria:
  - [ ] It checks render success, Brief duration, scaled safe zones, quote fidelity, and attribution fidelity.
  - [ ] The G3 presentation includes the preview result and a known-limitations field.
- Depends on: B-M2-05, B-M2-15
### B-M2-17: Capture phase timestamps
- Story: As the Maintainer, I want four timestamps per phase, so that gate delay and rework can be measured.
- PRD: FR-3.4, FR-9.4
- HITL gates touched: G1, G2, G3
- Substantive artifact: no
- Eval impact: none
- Routing: route:luna, add timestamp fields with low effort
- Acceptance criteria:
  - [ ] Each phase records start, gate-presented, human-decided, and completed timestamps.
  - [ ] Missing timestamps prevent a timing summary from claiming completion.
- Depends on: B-M2-07, B-M2-14, B-M2-16
### B-M2-18: Implement G3 animatic approval decision flow
- Story: As the Maintainer, I want a G3 decision flow, so that Final Render starts only after my approval.
- PRD: FR-3.5, FR-3.6, FR-9.4
- HITL gates touched: G3
- Substantive artifact: no
- Eval impact: none
- Routing: route:luna, implement the phase lock with low effort
- Acceptance criteria:
  - [ ] Pending or rejected G3 blocks `build` for Final Render; only a human decision record advances it.
  - [ ] The record carries decider, timestamp, artifact revision, decision, and notes.
  - [ ] The presentation shows the known limitations required by FR-3.4.
- Depends on: B-M2-03, B-M2-16, B-M2-17
### B-M2-19: Propagate stale lifecycle state
- Story: As the Contributor, I want changes to invalidate dependents, so that obsolete approvals cannot advance.
- PRD: FR-5.4, FR-7.6
- HITL gates touched: G1, G2, G3
- Substantive artifact: no
- Eval impact: none
- Routing: route:sol, implement invalidation with high effort
- Acceptance criteria:
  - [ ] Changed context or upstream input marks every downstream dependent stale.
  - [ ] Propagation resets affected approvals to pending before regeneration.
  - [ ] Tests cover PRODUCT.md, DESIGN.md, and every phase boundary.
- Depends on: B-M2-03, B-M2-07, B-M2-14, B-M2-18
### B-M2-20: Implement maintain
- Story: As the Maintainer, I want maintain to regenerate safely, so that accepted history is preserved.
- PRD: FR-5.4, FR-9.3
- HITL gates touched: G1, G2, G3
- Substantive artifact: yes
- Eval impact: none
- Routing: route:sol, implement regeneration with medium effort
- Acceptance criteria:
  - [ ] `maintain` applies stale handling before regeneration.
  - [ ] Regeneration creates new revisions and never replaces prior artifacts or decisions.
- Depends on: B-M2-02, B-M2-19
### B-M2-21: Build the M2 exit evidence script
- Story: As the Contributor, I want an executable exit script, so that funnel evidence is collected consistently.
- PRD: FR-1.5, FR-2.8, FR-3.4, FR-3.6, FR-7.3, FR-7.6, FR-9.4
- HITL gates touched: G1, G2, G3
- Substantive artifact: no
- Eval impact: none
- Routing: route:luna, implement the evidence script with medium effort
- Acceptance criteria:
  - [ ] It produces a bundle with G1 to G3 records, rankings, previews, timestamps, and revision history.
  - [ ] It fails on missing evidence and cannot synthesize human approval.
- Depends on: B-M2-13, B-M2-18, B-M2-19, B-M2-20
### B-M2-22: Perform the human M2 exit exercise
- Story: As the Maintainer, I want to exercise the funnel, so that a standard quote reaches an approved Animatic through real decisions.
- PRD: FR-1.5, FR-2.8, FR-3.6, FR-9.4
- HITL gates touched: G1, G2, G3
- Substantive artifact: no
- Eval impact: none
- Routing: route:human, perform and record the exit exercise
- Acceptance criteria:
  - [ ] One standard quote reaches an approved Animatic with the complete evidence bundle.
  - [ ] Only real human decision records advance G1, G2, and G3.
  - [ ] Pending, rejected, and stale states block advancement.
- Depends on: B-M2-21

## Parking lot

Audio, captions, auto-posting, and other aspect ratios are not scheduled. Audio is out of scope for v1 under ADR-010. Captions and on-screen subtitles are out of scope under ADR-011. Auto-posting and formats other than 9:16 are PRD non-goals.
