# Build tools

| File | Purpose |
|---|---|
| `team.js` | Authors, student IDs, GitHub logins – edit this first |
| `content.js` | All slide content and speaker notes (single source of truth) |
| `build_deck.js` | Generates `presentation.pptx` with pptxgenjs |
| `tts.py` | Synthesises narration from the notes (kokoro-onnx, offline) |
| `make_video.sh` | Combines slide images and narration into the MP4 with FFmpeg |
| `make_readme.py` | Writes the top-level README with timestamps |
| `rebuild.sh` | Runs everything after a change in `team.js` |

Requirements: Node 18+ (`pptxgenjs`, `react-icons`, `react`, `react-dom`, `sharp`), Python 3.10+ (`kokoro-onnx`, `soundfile`), LibreOffice, Poppler (`pdftoppm`), FFmpeg.
Model files `kokoro-v1.0.onnx` and `voices-v1.0.bin`: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
