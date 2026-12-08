#!/usr/bin/env bash
# After editing team.js (names, student IDs, GitHub logins): rebuilds the PPTX, PDF, video and README.
# Narration does not change (names/IDs are not spoken), so audio/*.wav is reused.
set -euo pipefail
cd "$(dirname "$0")"
: "${PPTX_SKILL:?set PPTX_SKILL to the pptx skill directory (for apply_theme.js and soffice.py)}"
node build_deck.js presentation.pptx
python3 "$PPTX_SKILL/scripts/office/soffice.py" --headless --convert-to pdf presentation.pptx
rm -rf frames && mkdir frames && pdftoppm -png -scale-to-x 1920 -scale-to-y 1080 presentation.pdf frames/f
./make_video.sh
python3 make_readme.py "${1:-}" "${2:-}"
