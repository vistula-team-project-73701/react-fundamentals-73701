"""Generates README.md with timestamps taken from the narration audio."""
import json, subprocess, glob, os, sys
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
team = json.loads(subprocess.check_output(["node", "-e", "console.log(JSON.stringify(require('./team.js')))"], cwd=HERE))
slides = json.loads(subprocess.check_output(["node", "-e", "console.log(JSON.stringify(require('./content.js').map(s=>({t:s.title,type:s.type,sp:s.speaker}))))"], cwd=HERE))
durs = [sf.info(f).duration for f in sorted(glob.glob(os.path.join(HERE, "audio", "slide*.wav")))]
assert len(durs) == len(slides), (len(durs), len(slides))

def ts(sec):
    sec = int(sec); return f"{sec // 3600}:{sec % 3600 // 60:02d}:{sec % 60:02d}" if sec >= 3600 else f"{sec // 60:02d}:{sec % 60:02d}"

t, rows = 0.0, []
for i, (s, d) in enumerate(zip(slides, durs), 1):
    who = team["members"][0 if s["sp"] == "A" else 1]["name"]
    title = s["t"] if s["type"] != "section" else "**" + s["t"] + "**"
    rows.append(f"| {ts(t)} | {i} | {title} | {who} |")
    t += d
total = t
A, B = team["members"]
repo = sys.argv[1] if len(sys.argv) > 1 else "https://github.com/USERNAME/react-fundamentals  ← TODO: your own repository URL"
yt = sys.argv[2] if len(sys.argv) > 2 else "https://www.youtube.com/watch?v=VIDEO_ID  ← TODO: paste the unlisted YouTube link"

readme = f"""# React Fundamentals

**Topic {team['topicId']} – React Fundamentals**
Team Project – IT · Vistula University · Basic track (theoretical presentation, minimum 40 minutes)

## Authors and contributions

| Student ID | GitHub | Contribution |
|---|---|---|
| **{A['id']}** | @{A['github']} | Topic owner (B07 in the topic allocation). Introduction, what React is, how a React app starts, Vite project setup, JSX (slides 1–6); components, component tree, props, lists and conditional rendering (slides 7–11); controlled forms, validation, React Router (slides 20–24); common mistakes, tools and testing (slides 31–32); closing. Narration of these parts. |
| **{B['id']}** | @{B['github']} | State with useState, the render cycle, immutable updates, lifting state up, hooks overview, useEffect and dependencies (slides 12–19); fetching data, loading/error/empty/success states, custom hook useTasks, creating tasks via the REST API, frontend architecture (slides 25–30); summary and references (slides 33–34). Narration of these parts. |

Both members reviewed the whole presentation and the speaker notes.

## Links

- **GitHub repository:** {repo}
- **YouTube recording:** {yt}
- **PowerPoint (editable, with full speaker notes):** [presentation.pptx](presentation.pptx) · direct link: {repo.split('  ')[0]}/blob/main/presentation.pptx
- **PDF copy (optional):** [presentation.pdf](presentation.pdf)
- Diagrams: [doc/diagrams.md](doc/diagrams.md)

Recording length: **{ts(total)}** ({total/60:.1f} minutes). Narration: AI-generated voices (allowed by the course rules). The spoken text is identical to the speaker notes in the PPTX.

## Learning objectives

After watching the presentation you should be able to:

1. Explain how a React single-page application starts and renders (index.html → main.jsx → `<App />` → DOM, reconciliation).
2. Write components in JSX, pass data with props, render lists with keys and conditional content.
3. Manage state with `useState`, update it immutably, lift state up, and explain the render cycle.
4. Use `useEffect` with correct dependencies and cleanup, and know when *not* to use an effect.
5. Build controlled forms with validation and navigate between pages with React Router.
6. Fetch tasks from a REST API and handle the loading, error, empty and success states; reuse the logic in a custom hook.

## Contents and timestamps

| Time | Slide | Topic | Speaker |
|---|---|---|---|
""" + "\n".join(rows) + f"""

## Outline

1. **Introduction**: why React (declarative UI, components, one-way data flow), how a React SPA starts, creating a project with Vite, JSX rules.
2. **Components and props**: function components, the component tree, props and callbacks, `map()` with `key`, conditional rendering.
3. **State and hooks**: `useState`, the event → render → commit cycle, immutable updates (spread, `filter`, `map`), lifting state up, overview of hooks and the rules of hooks, `useEffect`, cleanup and the dependency array.
4. **Forms and routing**: controlled inputs, validation and submit, React Router v8 (`Routes`, `Route`, `Link`, `useParams`, `useNavigate`, nested layouts, SPA rewrites on hosting).
5. **Fetching data**: `fetch` in an effect with `res.ok` and an ignore flag, the four UI states, a custom `useTasks` hook, `POST` to create a task and update the list.
6. **Good practice**: frontend architecture (pages → components → hooks → API module → REST API), eight common mistakes, React DevTools, ESLint, Vitest + React Testing Library, summary.

The presentation is theoretical (basic track). The code samples on the slides are complete enough to copy into a Vite React project, and they assume a backend with `GET /api/tasks` and `POST /api/tasks` as in the course's task API contract.

## Repository structure

```text
.
├── README.md
├── presentation.pptx      # editable slides + complete speaker notes
├── presentation.pdf       # viewing copy
├── doc/
│   └── diagrams.md        # Mermaid versions of the diagrams
└── tools/                 # scripts used to build the slides and narration
```

## How the materials were produced

- Slides: generated with `pptxgenjs` from `tools/content.js` (`tools/build_deck.js`). They are fully editable in PowerPoint.
- Narration: offline text-to-speech (Kokoro-82M via `kokoro-onnx`). Voice *am_michael* reads the parts of {A['id']}, voice *af_heart* the parts of {B['id']}. The text comes from the speaker notes (`tools/tts.py`).
- Video: slide images and narration combined with FFmpeg (`tools/make_video.sh`).
- AI tools were used to help prepare slides, notes and narration. The authors reviewed the content and are responsible for its correctness.

## References

1. React documentation – Learn React. https://react.dev/learn
2. React API reference – Hooks (`useState`, `useEffect`, `useRef`, `useContext`, `useMemo`, `useCallback`). https://react.dev/reference/react
3. React documentation – *You Might Not Need an Effect*. https://react.dev/learn/you-might-not-need-an-effect
4. React documentation – *Thinking in React*. https://react.dev/learn/thinking-in-react
5. React Blog – React 19.3 (September 2026). https://react.dev/blog
6. React Router documentation (v8). https://reactrouter.com/
7. Vite – Getting Started. https://vite.dev/guide/
8. MDN Web Docs – Fetch API. https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
9. Testing Library – React Testing Library. https://testing-library.com/docs/react-testing-library/intro/
10. Vitest. https://vitest.dev/
11. Course materials – *Team Project – IT: Presentation Topics*, topic B07. https://github.com/jakubsitekai/vistula-claude-glm/tree/main/grading
"""
open(os.path.join(HERE, "..", "react-repo", "README.md"), "w").write(readme)
print("README written; total", ts(total))
