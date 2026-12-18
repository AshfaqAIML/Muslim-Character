#!/usr/bin/env bash
# Restore file modes that sandbox tooling clobbered (100644 -> 100755).
# Only touches files that are 100644 on origin/main and 100755 locally.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

git diff --summary origin/main...main \
  | grep 'mode change 100644 => 100755' \
  | sed 's/^mode change 100644 => 100755 //' \
  > /tmp/modefix-files.txt

count=$(wc -l < /tmp/modefix-files.txt)
echo "Restoring modes on $count files..."

while IFS= read -r f; do
  [ -f "$f" ] && chmod 644 "$f"
done < /tmp/modefix-files.txt

git add -A
if git diff --cached --quiet; then
  echo "No staged changes — nothing to commit."
else
  git commit -m "fix: restore file modes clobbered by sandbox tooling"
  echo "Committed mode restoration."
fi
