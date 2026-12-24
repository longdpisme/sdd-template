#!/bin/sh
# Applies the settings that a repository made from a template does not inherit.
# Run once, signed in to gh as an admin of the repository.
set -eu

repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)

# The PR title and description become the commit on main.
gh api --silent -X PATCH "repos/$repo" \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false \
  -F delete_branch_on_merge=true \
  -f squash_merge_commit_title=PR_TITLE \
  -f squash_merge_commit_message=PR_BODY
echo "$repo: chỉ cho squash merge, commit lấy tiêu đề và mô tả PR."

if [ "$(gh api "repos/$repo/rulesets" --jq 'map(select(.name == "main")) | length')" != 0 ]; then
  echo "$repo: đã có ruleset main, giữ nguyên."
  exit 0
fi
if ! gh api --silent -X POST "repos/$repo/rulesets" --input .github/ruleset-main.json; then
  echo "$repo: chưa khóa được main. Repo private cần gói GitHub trả phí, hoặc chuyển repo sang public." >&2
  exit 1
fi
echo "$repo: main chỉ nhận thay đổi qua PR có CI xanh."
