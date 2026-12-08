# Diagrams used in the presentation

## How a React app starts (slide 4)

```mermaid
flowchart LR
    H[index.html<br/>div id=root] --> M[main.jsx<br/>createRoot.render]
    M --> A["&lt;App /&gt;"]
    A --> C[Component tree]
    C --> D[DOM in the browser]
```

## Component tree of the task manager (slide 9)

```mermaid
flowchart TD
    App["App (router, layout)"] --> Page["TasksPage (state: tasks, loading, error)"]
    Page --> Form[TaskForm]
    Page --> List[TaskList]
    List --> Item1[TaskItem]
    List --> Item2[TaskItem]
    Item1 --> Badge[StatusBadge]
    Page -. "props ↓" .-> List
    Item1 -. "onToggle ↑" .-> Page
```

## What happens when state changes (slide 14)

```mermaid
flowchart LR
    E[Event] --> S[setState]
    S --> R[Render: call component again]
    R --> C[Compare with previous UI]
    C --> D[Commit changed DOM]
```

## Four UI states of a data screen (slide 27)

```mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> Error: request failed
    Loading --> Empty: 200 OK, []
    Loading --> Success: 200 OK, data
    Error --> Loading: Retry
    Success --> Success: create / update / delete
```

## Frontend architecture (slide 30)

```mermaid
flowchart TD
    P[Pages / routes] --> C[Components]
    P --> H[Hooks: useTasks, useTask]
    H --> API[API module: getTasks, createTask]
    API -->|fetch, JSON over HTTP| B[(REST API + database)]
```
