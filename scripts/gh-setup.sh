#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="quote-reels-pipeline"
DESCRIPTION="Agent-driven Remotion pipeline for animated quote Reels: brief, styleframes, animatic, render, with human gates and a mechanical pre-ship gauntlet."
TOPICS=(
  remotion
  instagram-reels
  agent-skills
  motion-design
  ai-workflow
  claude-code
  design-thinking
  llm-as-judge
)

if OWNER="$(gh api user --jq .login 2>/dev/null)" && [[ -n "$OWNER" ]]; then
  :
else
  OWNER="ncolesummers"
fi

FULL_REPO="${OWNER}/${REPO_NAME}"

create_label() {
  local name="$1"
  local description="$2"
  local color="$3"
  gh label create "$name" \
    --repo "$FULL_REPO" \
    --description "$description" \
    --color "$color" \
    --force
}

echo "Checking GitHub authentication..."
gh auth status

echo "Creating ${FULL_REPO} when it does not exist..."
if gh repo view "$FULL_REPO" >/dev/null 2>&1; then
  echo "Repository already exists, skipping creation."
else
  gh repo create "$FULL_REPO" \
    --public \
    --description "$DESCRIPTION" \
    --source . \
    --remote origin \
    --push
fi

echo "Applying repository metadata and settings..."
gh repo edit "$FULL_REPO" \
  --description "$DESCRIPTION" \
  --default-branch main \
  --enable-issues \
  --enable-wiki=false \
  --enable-projects=false \
  --enable-discussions=false \
  --delete-branch-on-merge \
  --enable-squash-merge \
  --enable-merge-commit=false \
  --enable-rebase-merge=false

for topic in "${TOPICS[@]}"; do
  gh repo edit "$FULL_REPO" --add-topic "$topic"
done

echo "Creating or updating labels..."
create_label story "New product or pipeline work" 0E8A16
create_label bug "Something is not working" D73A4A
create_label needs-triage "Needs maintainer review" FBCA04
create_label route:luna "Route to luna for bulk or spec-clear work" 1D76DB
create_label route:sol "Route to sol for adversarial review" 5319E7
create_label route:opus "Route to Opus for deep reasoning" B60205
create_label route:human "Requires human judgment or approval" 0052CC
create_label P0 "Blocks work" B60205
create_label P1 "Should fix" D93F0B
create_label P2 "Nice to have" FBCA04
create_label P3 "Low priority nit" C5DEF5
create_label eval "Evaluation or quality work" 006B75
create_label skill "Skill or instruction work" 7057FF
create_label m0 "M0 repo and planning" F9D0C4
create_label m1 "M1 brand context and Remotion skeleton" F9D0C4
create_label m2 "M2 skill funnel: brief, styleframes, animatic" F9D0C4
create_label m3 "M3 mechanical gauntlet as CI" F9D0C4
create_label m4 "M4 judge tier and dual-review integration" F9D0C4
create_label m5 "M5 polish, templates, first release" F9D0C4

echo "Applying pull request protection to main..."
gh api -X PUT "repos/${FULL_REPO}/branches/main/protection" --input - <<'JSON'
{
  "required_status_checks": null,
  "enforce_admins": false,
  "required_pull_request_reviews": {
    "dismiss_stale_reviews": false,
    "require_code_owner_reviews": false,
    "required_approving_review_count": 0,
    "require_last_push_approval": false
  },
  "restrictions": null,
  "required_linear_history": false,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "block_creations": false,
  "required_conversation_resolution": false
}
JSON

echo "GitHub setup complete for ${FULL_REPO}."
echo "Open the M0 pull request separately after reviewing the repository in the browser."
