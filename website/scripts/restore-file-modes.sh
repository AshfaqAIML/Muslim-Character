#!/usr/bin/env bash
# Restore file modes that sandbox tooling clobbered (100644 -> 100755).
# Only touches files that are 100644 on origin/main and 100755 locally.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

git diff --summary origin/main...main \
  | grep 'mode change 100644 => 100755' \
  | sed -E 's/^ *mode change 100644 => 100755 //' \
  | sed -e 's/^"//' -e 's/"$//' -e 's/\\/\//g' \
  > /tmp/modefix-files.txt

count=$(wc -l < /tmp/modefix-files.txt)
echo "Restoring modes on $count files..."

fixed=0
while IFS= read -r f; do
  if [ -f "$f" ]; then
    chmod 644 "$f"
    fixed=$((fixed + 1))
  else
    echo "MISSING: $f" >&2
  fi
done < /tmp/modefix-files.txt
echo "chmod applied to $fixed files."

git add -A
if git diff --cached --quiet; then
  echo "No staged changes — nothing to commit."
else
  git commit -m "fix: restore file modes clobbered by sandbox tooling"
  echo "Committed mode restoration."
fi
