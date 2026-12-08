# React Fundamentals

**Topic B07 – React Fundamentals**
Team Project – IT · Vistula University · Basic track (theoretical presentation, minimum 40 minutes)

## Authors and contributions

| Student ID | GitHub | Contribution |
|---|---|---|
| **73701** | @vistula-team-project-73701 | Topic owner (B07 in the topic allocation). Introduction, what React is, how a React app starts, Vite project setup, JSX (slides 1–6); components, component tree, props, lists and conditional rendering (slides 7–11); controlled forms, validation, React Router (slides 20–24); common mistakes, tools and testing (slides 31–32); closing. Narration of these parts. |
| **72930** | @vistula-team-project-72930 | State with useState, the render cycle, immutable updates, lifting state up, hooks overview, useEffect and dependencies (slides 12–19); fetching data, loading/error/empty/success states, custom hook useTasks, creating tasks via the REST API, frontend architecture (slides 25–30); summary and references (slides 33–34). Narration of these parts. |

Both members reviewed the whole presentation and the speaker notes.

## Links

- **GitHub repository:** https://github.com/vistula-team-project-73701/react-fundamentals-73701
- **YouTube recording:** https://www.youtube.com/watch?v=VIDEO_ID  ← TODO: paste the unlisted YouTube link
- **PowerPoint (editable, with full speaker notes):** [presentation.pptx](presentation.pptx) · direct link: https://github.com/vistula-team-project-73701/react-fundamentals-73701/blob/main/presentation.pptx
- **PDF copy (optional):** [presentation.pdf](presentation.pdf)
- Diagrams: [doc/diagrams.md](doc/diagrams.md)

Recording length: **53:31** (53.5 minutes). Narration: AI-generated voices (allowed by the course rules). The spoken text is identical to the speaker notes in the PPTX.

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
| 00:00 | 1 | React Fundamentals | Student 73701 |
| 01:18 | 2 | Agenda and learning objectives | Student 73701 |
| 02:52 | 3 | Why React? | Student 73701 |
| 04:37 | 4 | How a React app starts in the browser | Student 73701 |
| 06:26 | 5 | Creating a project with Vite | Student 73701 |
| 08:24 | 6 | JSX: HTML-like syntax in JavaScript | Student 73701 |
| 10:23 | 7 | **Components and props** | Student 73701 |
| 10:44 | 8 | A component is a function that returns UI | Student 73701 |
| 12:26 | 9 | The component tree | Student 73701 |
| 14:07 | 10 | Props: passing data into components | Student 73701 |
| 15:57 | 11 | Rendering lists and conditional content | Student 73701 |
| 17:53 | 12 | **State and hooks** | Student 72930 |
| 18:24 | 13 | State with useState | Student 72930 |
| 19:58 | 14 | What happens when state changes | Student 72930 |
| 21:37 | 15 | Update state immutably | Student 72930 |
| 23:10 | 16 | Lifting state up | Student 72930 |
| 24:53 | 17 | The most important hooks | Student 72930 |
| 26:40 | 18 | Side effects with useEffect | Student 72930 |
| 28:17 | 19 | When does an effect run? | Student 72930 |
| 30:03 | 20 | **Forms and routing** | Student 73701 |
| 30:28 | 21 | Controlled inputs | Student 73701 |
| 32:13 | 22 | Validation and submitting a form | Student 73701 |
| 34:03 | 23 | Routing with React Router | Student 73701 |
| 35:56 | 24 | More routing tools | Student 73701 |
| 37:45 | 25 | **Fetching and rendering tasks** | Student 72930 |
| 38:16 | 26 | Fetching tasks in a component | Student 72930 |
| 39:57 | 27 | Four states of every data screen | Student 72930 |
| 41:37 | 28 | A custom hook: useTasks | Student 72930 |
| 43:21 | 29 | Creating a task and updating the list | Student 72930 |
| 45:04 | 30 | Architecture of a React frontend | Student 72930 |
| 46:42 | 31 | Common mistakes and how to avoid them | Student 73701 |
| 48:28 | 32 | Tools and testing | Student 73701 |
| 50:19 | 33 | Summary | Student 72930 |
| 51:57 | 34 | References | Student 72930 |
| 52:52 | 35 | Thank you | Student 73701 |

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
- Narration: offline text-to-speech (Kokoro-82M via `kokoro-onnx`). Voice *am_michael* reads the parts of 73701, voice *af_heart* the parts of 72930. The text comes from the speaker notes (`tools/tts.py`).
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
