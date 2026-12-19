#!/usr/bin/env bash
# Publish a fast-forward snapshot of main:docs only to the owner's separate site.
set -euo pipefail
cd "$(dirname "$0")/.."
test "$(git remote get-url --push origin)" = "https://github.com/hkluiml/maths-lab.git"
test "$(git branch --show-current)" = main
test -z "$(git status --porcelain --untracked-files=normal)"
test -s docs/index.html && test -s docs/teacher.html || exit 1
git push origin main
tree=$(git rev-parse main:docs)
parents=()
if git ls-remote --exit-code origin refs/heads/gh-pages >/dev/null; then
    git fetch origin gh-pages
    if [ "$(git rev-parse 'FETCH_HEAD^{tree}')" = "$tree" ]; then
        echo "gh-pages already up to date"
        exit 0
    fi
    parents=(-p "$(git rev-parse FETCH_HEAD)")
fi
snapshot=$(git commit-tree "$tree" "${parents[@]}" -m "Publish maths-lab from $(git rev-parse --short main)")
git push origin "$snapshot":refs/heads/gh-pages
git ls-remote origin refs/heads/main refs/heads/gh-pages
