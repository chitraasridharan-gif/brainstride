#!/usr/bin/env bash
# Says whether this push changes the live app: compares it with the last version that was really published.
# Writes live=yes or live=no. Anything unclear counts as yes, so it waits for approval.
set -uo pipefail
published=""
for id in $(gh api "repos/$GITHUB_REPOSITORY/deployments?environment=github-pages&per_page=20" --jq '.[].id'); do
  if gh api "repos/$GITHUB_REPOSITORY/deployments/$id/statuses" --jq '.[].state' | grep -qx success; then
    published=$(gh api "repos/$GITHUB_REPOSITORY/deployments/$id" --jq .sha); break
  fi
done
live=yes; files="(could not find the last published version)"
if [[ "$published" =~ ^[0-9a-f]{40}$ ]] && files=$(git diff --name-only --no-renames "$published" HEAD -- . ':!preview' ':!README.md' 2>&1); then
  [ -z "$files" ] && live=no
fi
echo "live=$live" >> "$GITHUB_OUTPUT"
{ echo "Last published: ${published:-unknown}"; echo "Changes the live app: $live"; echo "$files" | head -30; } | tee -a "$GITHUB_STEP_SUMMARY"
