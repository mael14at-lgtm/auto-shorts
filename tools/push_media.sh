#!/usr/bin/env bash
# Publish a rendered video on the `media` branch, keeping only the 3 most recent videos.
# The branch is rewritten each time (orphan commit, force push) so the repository does not grow.
# Usage: bash tools/push_media.sh out/0002.mp4
set -euo pipefail
VID="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
NAME="$(basename "$VID")"
REPO="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
ORIGIN="$(git -C "$REPO" remote get-url origin)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"
git init -q
git remote add origin "$ORIGIN"
if git fetch -q --depth 1 origin media 2>/dev/null; then
  git checkout -q FETCH_HEAD -- . 2>/dev/null || true
fi
cp "$VID" "$TMP/$NAME"
ls -1 *.mp4 | sort | head -n -3 | xargs -r rm -f
git checkout -q --orphan media
git add -A
git -c user.name="auto-shorts" -c user.email="auto-shorts@users.noreply.github.com" commit -qm "media: $NAME"
git push -q -f origin media
echo "https://raw.githubusercontent.com/$(echo "$ORIGIN" | sed -E 's#.*github.com[/:]##; s#\.git$##; s#^.*/(mael14at-lgtm/auto-shorts)$#\1#')/media/$NAME"
