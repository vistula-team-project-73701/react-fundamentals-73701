// Content of the presentation "React Fundamentals" (topic B07).
// Every slide carries its speaker notes; the same text is used for the narration.
// speaker: "A" = student 73701, "B" = student 72930.

module.exports = [
  // 1 ─────────────────────────────────────────────
  {
    type: "title", speaker: "A", section: "Introduction",
    title: "React Fundamentals",
    subtitle: "Components, state, hooks, forms, routing and data fetching",
    notes: `Hello, and welcome to our presentation for the Team Project IT course. Our topic is React Fundamentals. React is a JavaScript library for building user interfaces, and today it is one of the most widely used tools for building web frontends. If you build the semester project with a React frontend, everything in this presentation applies directly to your work.

Our student numbers are shown on this slide, seventy three seven oh one and seventy two nine three oh. We have divided the presentation between us. I will start with the basics: what React is, how a React application starts, the JSX syntax, components and props, and later forms and routing. My teammate will explain state, hooks, effects and data fetching, with loading and error handling, and will close with a summary.

The presentation is theoretical, but it is full of concrete code. Throughout the whole talk we use one running example: a simple task manager, where a user can see a list of tasks, open the details of one task, mark tasks as done and add new ones. By the end you will know all the building blocks needed to write that application yourself.`,
  },
  // 2 ─────────────────────────────────────────────
  {
    type: "agenda", speaker: "A",
    title: "Agenda and learning objectives",
    items: [
      { n: "01", t: "What React is", d: "Declarative UI, SPA, Vite, JSX" },
      { n: "02", t: "Components and props", d: "Composition, lists, conditions" },
      { n: "03", t: "State and hooks", d: "useState, rendering, useEffect" },
      { n: "04", t: "Forms and routing", d: "Controlled inputs, React Router" },
      { n: "05", t: "Fetching data", d: "Loading, error, empty, success" },
      { n: "06", t: "Good practice", d: "Mistakes, tools, testing" },
    ],
    objectives: [
      "Explain how a React app renders",
      "Build components that receive props",
      "Manage state and side effects with hooks",
      "Write controlled forms and routes",
      "Fetch tasks and show loading and errors",
    ],
    notes: `Here is our plan. The presentation has six parts.

In part one we explain what React is and why it exists, how a single page application starts in the browser, how to create a project with Vite, and what JSX is.

In part two we look at components and props: how to split the user interface into small reusable pieces, how to pass data into them, and how to render lists and conditional content.

In part three my teammate explains state and hooks: the useState hook, what actually happens when React renders, why state must be treated as immutable, and how to run side effects with useEffect.

In part four I come back to forms and routing: controlled inputs, validation, and navigation between pages with React Router.

Part five is about fetching data from a REST API, and about the four states every screen that loads data has to handle: loading, error, empty and success.

Finally, in part six we look at common mistakes, useful tools and testing, and then we summarise.

On the right you can see our learning objectives. After these forty minutes you should be able to explain how a React application renders, build components that receive props, manage state and side effects with hooks, write controlled forms and routes, and fetch a list of tasks from a server while showing proper loading and error messages.`,
  },
  // 3 ─────────────────────────────────────────────
  {
    type: "cards", speaker: "A",
    title: "Why React?",
    icons: ["FaCode", "FaPuzzlePiece", "FaArrowDown", "FaUsers"],
    cards: [
      { tag: "DECLARATIVE", h: "Describe the result", t: "You say what the UI should look like for the current data. React updates the page." },
      { tag: "COMPONENTS", h: "Build from small pieces", t: "Each part of the screen is a reusable function with its own logic and markup." },
      { tag: "ONE-WAY DATA", h: "Data flows down", t: "Parents pass data to children. Easy to follow where a value comes from." },
      { tag: "ECOSYSTEM", h: "Huge community", t: "Created at Facebook (2013), now governed by the React Foundation. Current major version: React 19." },
    ],
    footer: "UI = f(state)",
    notes: `Why do we need React at all? Before libraries like React, developers updated web pages imperatively. You would find an element in the page, change its text, add a class, append a new list item, and remember to remove the old one. In a small page this works, but in a large application the page and the data quickly drift apart, and bugs appear.

React solves this with four ideas.

First, React is declarative. You do not write step by step instructions for changing the page. Instead, you describe what the user interface should look like for the current data, and React works out which changes are needed in the browser.

Second, React is component based. You build the screen from small, independent pieces called components. A task list, a single task item, a button, a form, each is a component with its own logic and markup, and you can reuse them.

Third, data flows in one direction, from parent components down to their children. This makes it easy to follow where a value comes from when something goes wrong.

Fourth, the ecosystem. React was created at Facebook and open sourced in twenty thirteen. In twenty twenty six its governance moved to an independent React Foundation, and the current major version is React nineteen. There are libraries for almost everything, and a very large community.

The formula at the bottom summarises React in one line: the user interface is a function of the state. When the state changes, React calls your function again and updates the page.`,
  },
  // 4 ─────────────────────────────────────────────
  {
    type: "flow", speaker: "A",
    title: "How a React app starts in the browser",
    flow: ["index.html", "main.jsx", "<App />", "Components", "DOM"],
    flowSub: ["Empty <div id=\"root\">", "createRoot(…).render()", "Root component", "Tree of functions", "What the user sees"],
    points: [
      { h: "Single Page Application", t: "The server sends one HTML page; React builds and updates everything inside it." },
      { h: "Virtual representation", t: "Components return a description of the UI; React compares it with the previous one." },
      { h: "Minimal DOM updates", t: "Only the parts that really changed are written to the page." },
    ],
    notes: `Let us look at how a React application actually starts in the browser.

Everything begins with a very small HTML file, index dot html. It contains almost nothing, just an empty div element with the id root, and a script tag.

That script is main dot jsx, the entry point of our application. It calls create root on the root div and asks React to render our top level component, called App.

App is the root of a tree of components. App renders a layout, the layout renders a task page, the page renders a task list, and so on. Each of these components is a function that returns a description of a piece of the user interface.

Finally, React takes this description and creates real DOM elements in the browser, which is what the user sees.

This architecture is called a single page application. The server sends one HTML page only once. After that, React builds and updates everything inside it, and when the user navigates, the browser does not reload the page. Data is loaded from the backend in the background, usually as JSON from a REST API.

How does React update the page efficiently? When data changes, React calls the affected components again and gets a new description of the user interface. It compares the new description with the previous one, and only writes the parts that really changed to the page. This process is called reconciliation, and it is the reason why we can write simple declarative code without worrying about performance in most cases.`,
  },
  // 5 ─────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "Creating a project with Vite",
    code: `$ npm create vite@latest tasks-app -- --template react
$ cd tasks-app
$ npm install
$ npm run dev        # http://localhost:5173

tasks-app/
├── index.html       # <div id="root"></div>
├── package.json     # dependencies, scripts
├── vite.config.js
└── src/
    ├── main.jsx     # createRoot(...).render(<App />)
    ├── App.jsx      # root component
    └── components/  # TaskList.jsx, TaskItem.jsx …`,
    callouts: [
      { h: "npm create vite", t: "Generates a ready React project." },
      { h: "npm run dev", t: "Dev server with instant hot reload." },
      { h: "src/main.jsx", t: "Entry point that mounts <App />." },
      { h: "npm run build", t: "Optimised static files in dist/ for hosting." },
    ],
    notes: `To start a new React project today, the most common tool is Vite. Vite is a build tool and development server. It is very fast, and it is the setup recommended in many tutorials and in our course materials.

You need Node dot js installed. Then you run npm create vite at latest, give the project a name, here tasks app, and choose the React template. After that you enter the folder, run npm install to download the dependencies, and run npm run dev. Vite starts a development server, by default on port fifty one seventy three, and you can open the application in the browser. When you save a file, the page updates almost instantly, without losing its state. This is called hot module replacement.

Below you can see the structure of the generated project. Index dot html contains the empty root div. Package dot json lists the dependencies, such as react and react dom, and the scripts like dev and build. Vite config dot js configures the build. In the src folder, main dot jsx is the entry point that mounts the App component, and App dot jsx is our root component. It is a good habit to put other components into a components folder, one component per file.

When the application is ready for production, you run npm run build. Vite then produces optimised static files in the dist folder, plain HTML, JavaScript and CSS, which can be hosted on any static hosting service.

Larger projects often use a full framework built on React, such as Next dot js or React Router in framework mode, but for learning the fundamentals, plain React with Vite is the best start.`,
  },
  // 6 ─────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "JSX: HTML-like syntax in JavaScript",
    code: `function Welcome() {
  const user = "Anna";
  const openTasks = 3;

  return (
    <div className="welcome">
      <h1>Hello, {user}!</h1>
      <p>You have {openTasks} open tasks.</p>
      <img src="/logo.svg" alt="Logo" />
      <button onClick={() => alert("Hi")}>
        Say hi
      </button>
    </div>
  );
}`,
    callouts: [
      { h: "{ expressions }", t: "Any JavaScript value inside curly braces." },
      { h: "className, onClick", t: "camelCase attributes; class becomes className." },
      { h: "Close every tag", t: "<img /> must be self-closed." },
      { h: "One root element", t: "Wrap siblings in a <div> or <>…</>." },
    ],
    notes: `React components describe the user interface with a syntax called JSX. JSX looks like HTML, but it lives inside JavaScript. A build tool such as Vite translates it into ordinary JavaScript function calls.

Look at the example. The Welcome function has two variables, a user name and a number of open tasks. Then it returns something that looks like HTML: a div with a heading, a paragraph, an image and a button.

The first important rule is curly braces. Inside JSX, curly braces switch back to JavaScript. So hello, curly brace user, displays the value of the variable. You can put any JavaScript expression there: a variable, a calculation, or a function call.

Second, attributes are written in camel case, because they map to JavaScript properties. The HTML class attribute becomes className, because class is a reserved word in JavaScript, and onclick becomes onClick, with a capital C. Notice that onClick receives a function, not a string.

Third, JSX is stricter than HTML. Every tag must be closed. An image tag, which in HTML may stay open, must be written with a slash at the end.

Fourth, a component must return a single root element. If you want to return two sibling elements, wrap them in a div, or in an empty tag called a fragment, which does not add anything to the page.

One more thing: JSX automatically escapes values inserted with curly braces. If a task title contains HTML code, it is displayed as text, not executed. This protects your application from a whole class of security problems called cross site scripting.`,
  },
  // 7 ─────────────────────────────────────────────
  {
    type: "section", speaker: "A", section: "Part 2 – Components and props",
    num: "Part 2",
    title: "Components and props",
    subtitle: "Building the UI from small, reusable pieces",
    notes: `Now that we know how a React project is set up and how JSX works, let us look at the most important concept in React: components. In this part we will define components, see how they form a tree, pass data into them with props, and render lists of tasks and conditional content.`,
  },
  // 8 ─────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "A component is a function that returns UI",
    code: `// TaskItem.jsx
export default function TaskItem() {
  return (
    <li className="task">
      <input type="checkbox" />
      <span>Prepare slides</span>
    </li>
  );
}

// App.jsx
import TaskItem from "./TaskItem";

export default function App() {
  return <ul><TaskItem /><TaskItem /></ul>;
}`,
    callouts: [
      { h: "Capitalised name", t: "<TaskItem /> is a component, <li> is HTML." },
      { h: "Returns JSX", t: "The function describes a piece of the screen." },
      { h: "export / import", t: "One component per file, reused anywhere." },
    ],
    notes: `In modern React, a component is simply a JavaScript function that returns JSX. That is all.

At the top you see the file TaskItem dot jsx. The function TaskItem returns a list item with a checkbox and the title of a task. We export it, so that other files can use it.

At the bottom you see App dot jsx. It imports TaskItem and uses it inside an unordered list, twice. Notice the syntax: we use the component like an HTML tag, angle bracket TaskItem slash angle bracket.

There is one strict naming rule. Component names must start with a capital letter. This is how React tells them apart from built in HTML elements. A lowercase li is an HTML list item; a capitalised TaskItem is our own component. If you name your component with a lowercase letter, React will treat it as an unknown HTML tag and nothing will work.

Older React code, which you may still find online, used classes that extend React dot Component, with a render method. Function components with hooks have replaced them as the recommended approach, and all new code should use functions, as we do in this presentation.

Of course, this TaskItem has a problem: it always shows the same text, prepare slides. Both items in our list are identical. To make a component reusable, we need to pass data into it, and that is what props are for. But first, let us look at how components fit together.`,
  },
  // 9 ─────────────────────────────────────────────
  {
    type: "layers", speaker: "A",
    title: "The component tree",
    layers: [
      { h: "<App />", t: "Router, global layout" },
      { h: "<TasksPage />", t: "Loads tasks, holds state" },
      { h: "<TaskForm /> + <TaskList />", t: "Add a task, show the list" },
      { h: "<TaskItem />", t: "One task: checkbox and title" },
      { h: "<StatusBadge />", t: "Small presentational piece" },
    ],
    sideLabels: [{ text: "props ↓", y: 1.0 }, { text: "events ↑", y: 3.1 }],
    points: [
      "Every app is a tree with one root",
      "Parents render children and pass them data",
      "Smart pages fetch data; small components just display",
      "Split when a piece is reused or grows too big",
    ],
    notes: `Every React application is a tree of components with a single root. This diagram shows the tree of our task manager.

At the top is App. It sets up the router and the global layout, such as a navigation bar.

Below it is the TasksPage component. This is a page level component. It loads the tasks from the server and holds them in its state.

TasksPage renders two children: TaskForm, where the user can add a new task, and TaskList, which displays all tasks.

TaskList renders one TaskItem for every task, and each TaskItem uses a tiny StatusBadge component to show whether the task is open or done.

Notice the labels next to the arrows. Data flows down the tree through props: the page gives the list of tasks to TaskList, and TaskList gives one task to each TaskItem. Events flow up: when the user clicks a checkbox inside TaskItem, it calls a function that it received from its parent, and the change is handled in TasksPage, where the state lives.

A useful pattern is to separate smart components from presentational ones. Page components know where the data comes from and how to change it. Small components like TaskItem or StatusBadge just display what they receive, which makes them easy to reuse and to test.

When should you create a new component? A good rule is: when a piece of the screen is used in more than one place, or when a component grows so large that it is hard to understand.`,
  },
  // 10 ────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "Props: passing data into components",
    code: `function TaskItem({ title, done, onToggle }) {
  return (
    <li className={done ? "task done" : "task"}>
      <input type="checkbox"
             checked={done}
             onChange={onToggle} />
      <span>{title}</span>
    </li>
  );
}

// parent
<TaskItem title="Prepare slides" done={false}
          onToggle={() => toggle(42)} />
<TaskItem title="Book a room" done={true}
          onToggle={() => toggle(7)} />`,
    callouts: [
      { h: "Like function arguments", t: "Parent sets them as attributes." },
      { h: "Destructuring", t: "{ title, done } reads them by name." },
      { h: "Read-only", t: "A component never changes its own props." },
      { h: "Functions as props", t: "onToggle lets the child notify the parent." },
    ],
    notes: `Props, short for properties, are how a parent component passes data into a child. You can think of them as the arguments of the component function.

In the bottom part of the slide, the parent renders TaskItem twice, with different attributes: a title, a done flag and an onToggle function. Strings are written in quotes; any other JavaScript value, like false, true or a function, is written in curly braces.

React collects all these attributes into one object and passes it to the component. In the TaskItem function at the top, we use JavaScript destructuring, the curly braces in the parameter list, to read title, done and onToggle by name.

Inside, we use the props to build the user interface. The class name depends on done. The checkbox is checked when the task is done. The title is displayed in a span. Now the same component shows two different tasks. That is reusability.

There are two important rules about props. First, props are read only. A component must never modify its own props. If something needs to change, the parent changes the data and passes new props.

Second, props can be functions. The onToggle prop is a callback. When the user clicks the checkbox, TaskItem simply calls onToggle, and the parent decides what to do. This is exactly the events up part of the diagram on the previous slide: the child notifies, the parent owns the data.

There is also a special prop called children, which contains whatever you put between the opening and closing tag of a component. It is useful for wrappers such as cards or layouts.`,
  },
  // 11 ────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "Rendering lists and conditional content",
    code: `function TaskList({ tasks, onToggle }) {
  if (tasks.length === 0) {
    return <p>No tasks yet. Add one!</p>;
  }
  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          title={task.title}
          done={task.status === "DONE"}
          onToggle={() => onToggle(task.id)} />
      ))}
    </ul>
  );
}
// inline: {isAdmin && <DeleteButton />}
//         {done ? <Badge>Done</Badge> : null}`,
    callouts: [
      { h: "array.map()", t: "Turns data into a list of elements." },
      { h: "key", t: "Stable unique id, never the array index if order can change." },
      { h: "Early return", t: "Show a message when the list is empty." },
      { h: "&& and ? :", t: "Show or hide parts inline." },
    ],
    notes: `Two things appear in almost every screen: lists and conditions. React does not have special template syntax for them. We use plain JavaScript.

To render a list, we use the array map method. TaskList receives an array of tasks. Tasks dot map takes each task object and returns a TaskItem element for it. The result is an array of elements, which React renders one after another inside the list.

Notice the key attribute. Whenever you render a list, every element needs a key that uniquely identifies it among its siblings. React uses keys to match elements between renders, so it knows which item was added, removed or moved. The best key is a stable id from your data, like the task id from the database. Avoid using the array index as a key when the list can be sorted, filtered or reordered, because then React may mix up the state of different items. If you forget the key, React shows a warning in the console.

For conditions, the first technique is an early return. If the tasks array is empty, we return a friendly message instead of an empty list. An empty state is part of good user interface design.

The comments at the bottom show two inline techniques. The double ampersand operator renders the element only if the condition is true, for example a delete button only for administrators. The ternary operator, with a question mark and a colon, chooses between two alternatives. Returning null means render nothing.

With components, props, lists and conditions, we can already display any data. But so far nothing changes. For interactivity we need state, and my teammate will explain it now.`,
  },
  // 12 ────────────────────────────────────────────
  {
    type: "section", speaker: "B", section: "Part 3 – State and hooks",
    num: "Part 3",
    title: "State and hooks",
    subtitle: "Making components interactive",
    notes: `Thank you. So far our components only display what they receive. But a real application changes all the time. The user types into a field, clicks a checkbox, opens a dialog, or new data arrives from the server. Data that changes over time and affects what is shown on the screen is called state. In this part I will explain the useState hook, what happens during rendering, why state must be updated immutably, and how to run side effects with the useEffect hook.`,
  },
  // 13 ────────────────────────────────────────────
  {
    type: "code", speaker: "B",
    title: "State with useState",
    code: `import { useState } from "react";

function TaskCounter() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <p>Completed today: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} details
      </button>
    </div>
  );
}`,
    callouts: [
      { h: "useState(initial)", t: "Returns [current value, setter]." },
      { h: "Setter triggers render", t: "React calls the component again with the new value." },
      { h: "Local and private", t: "Each component instance has its own state." },
    ],
    notes: `The basic tool for state in React is the useState hook. A hook is a special function whose name starts with use, and which lets a function component use React features.

Look at the example. We import useState from react. Inside the component, we call useState with an initial value, here zero. It returns an array with exactly two elements: the current value and a function to change it. With array destructuring we name them count and set count. By convention the setter is called set, followed by the name of the value.

In the JSX we display count. When the user clicks the plus one button, we call set count with count plus one.

Here is the key idea. Calling the setter does not simply change a variable. It tells React: this component's state has changed, please render it again. React then calls the TaskCounter function again. This time, useState returns the new value, one, and the new JSX shows one.

Why can't we just use a normal variable, like let count equals zero, and increase it? Because a normal variable is recreated every time the function runs, and changing it does not tell React to update the screen. useState solves both problems: React remembers the value between renders, and the setter triggers a new render.

A component can have several pieces of state. Here we also have visible, a boolean that toggles the label of the second button.

State is local and private. If we render TaskCounter twice, each copy has its own count.`,
  },
  // 14 ────────────────────────────────────────────
  {
    type: "flow", speaker: "B",
    title: "What happens when state changes",
    flow: ["Event", "setState", "Render", "Compare", "Commit"],
    flowSub: ["Click, typing, data loaded", "Schedule an update", "Call component again", "New vs. previous UI", "Update only changed DOM"],
    points: [
      { h: "Rendering = calling your function", t: "Components must be pure: same props and state give the same JSX." },
      { h: "Updates are batched", t: "Several setState calls in one event cause one render." },
      { h: "State is a snapshot", t: "Inside one render, count keeps its value; use setCount(c => c + 1) for updates based on the previous value." },
    ],
    notes: `Let us look more closely at what happens when state changes, because understanding this cycle prevents many bugs.

It starts with an event: a click, a key press, or data arriving from the server. The event handler calls a state setter. The setter does not change anything immediately. It schedules an update.

Then React renders. Rendering simply means that React calls your component function again, with the current props and the new state. The function returns new JSX.

React compares this new description with the previous one, and finally it commits: it writes only the differences to the real DOM in the browser.

There are three practical consequences, shown in the cards below.

First, rendering is just calling your function, possibly many times. So components must be pure. Given the same props and state, they must return the same JSX, and they must not do things like sending requests or changing global variables while rendering. Such side effects belong in event handlers or in effects, which we will see in a moment.

Second, updates are batched. If one event handler calls several setters, React performs only one render at the end, which is efficient.

Third, state is a snapshot. Inside one render, the value of count is fixed. If you call set count of count plus one three times in a row, the result is only one more, not three, because all three calls read the same old snapshot. When the new value depends on the previous one, pass a function instead: set count, c arrow c plus one. React calls it with the latest value.`,
  },
  // 15 ────────────────────────────────────────────
  {
    type: "pitfalls", speaker: "B",
    title: "Update state immutably",
    labels: ["Mutates (wrong)", "New value (right)", "Operation"],
    pairs: [
      { bad: "tasks.push(newTask);\nsetTasks(tasks);", good: "setTasks([...tasks, newTask]);", why: "Add an item" },
      { bad: "tasks.splice(i, 1);", good: "setTasks(tasks.filter(\n  t => t.id !== id));", why: "Remove an item" },
      { bad: "task.done = true;", good: "setTasks(tasks.map(t =>\n  t.id === id ? {...t, done: true} : t));", why: "Change one item" },
      { bad: "user.name = \"Ola\";", good: "setUser({ ...user, name: \"Ola\" });", why: "Change an object field" },
    ],
    notes: `One rule about state causes more bugs for beginners than any other: state must be updated immutably. This means you never change an existing array or object in state. Instead, you create a new one and pass it to the setter.

Why? React decides whether something changed by comparing the old and the new value by reference. If you push a new task into the existing array and then call set tasks with the same array, React sees the same object and may skip the update. The screen does not change, even though the data did.

Let us go through the four most common operations. On the left, in red, is the wrong mutating version; in the middle, in green, the correct one.

To add an item, do not use push. Create a new array with the spread operator: three dots tasks, followed by the new task.

To remove an item, do not use splice. Use filter, which returns a new array without the task whose id matches.

To change one item, for example to mark a task as done, do not assign to task dot done. Use map: for the task with the matching id, return a copy of the task with done set to true; return every other task unchanged.

To change one field of an object, create a copy with the spread operator and override that field.

These three tools, spread, filter and map, cover almost every situation. If you remember just one sentence from this slide: never change state directly, always replace it with a new value.`,
  },
  // 16 ────────────────────────────────────────────
  {
    type: "serialize", speaker: "B",
    title: "Lifting state up",
    left: { h: "Parent owns the state", code: `function TasksPage() {
  const [tasks, setTasks] =
    useState(initialTasks);

  function toggle(id) {
    setTasks(tasks.map(t =>
      t.id === id
        ? { ...t, done: !t.done }
        : t));
  }

  return <TaskList tasks={tasks}
                   onToggle={toggle} />;
}` },
    right: { h: "Children receive props", code: `function TaskList({ tasks, onToggle }) {
  return (
    <ul>
      {tasks.map(t => (
        <TaskItem key={t.id}
          title={t.title}
          done={t.done}
          onToggle={() =>
            onToggle(t.id)} />
      ))}
    </ul>
  );
}` },
    note: "Put state in the closest common parent of all components that need it. Data goes down as props, changes go up as callbacks.",
    notes: `Often, two or more components need the same data. For example, the task list shows tasks, a counter in the header shows how many are still open, and the form adds new ones. Where should the state live?

The answer is a pattern called lifting state up. You move the state to the closest common parent of all components that need it, and pass it down as props.

On the left is our page component, TasksPage. It owns the state: the tasks array, created with useState. It also defines a toggle function. Toggle receives a task id and replaces the array with a new one, created with map, in which the matching task has its done flag inverted. This is exactly the immutable update from the previous slide.

The page renders TaskList and passes two props: the tasks themselves, and the toggle function, under the name on toggle.

On the right, TaskList does not have any state at all. It receives tasks and on toggle as props, maps every task to a TaskItem, and gives each item a small arrow function that calls on toggle with that task's id.

When the user clicks a checkbox, the call travels up: TaskItem calls its prop, TaskList calls on toggle with the id, and TasksPage updates the state. Then the new data travels down: React renders the page again, and the list and all items receive fresh props.

This combination, data down and events up, is the core of React's one way data flow. For data needed by many distant components, such as the logged in user, React also offers context, but lifting state up is the first tool to reach for.`,
  },
  // 17 ────────────────────────────────────────────
  {
    type: "table", speaker: "B",
    title: "The most important hooks",
    header: ["Hook", "Purpose", "Typical use in a task app"],
    colW: [2.9, 4.3, 4.93], monoFirst: true,
    rows: [
      ["useState", "Remember a value between renders", "Tasks list, form fields, open/closed dialog"],
      ["useEffect", "Synchronise with the outside world", "Fetch tasks when the page opens"],
      ["useRef", "Keep a value without re-rendering; access a DOM node", "Focus the title input"],
      ["useContext", "Read shared data without passing props", "Logged-in user, theme"],
      ["useMemo / useCallback", "Cache a calculation or a function", "Expensive filtering of a long list"],
      ["Custom hook (useTasks)", "Reuse stateful logic between components", "Loading tasks with loading and error state"],
    ],
    note: "Rules of hooks: call them only at the top level of a component or custom hook, never inside conditions, loops or nested functions.",
    notes: `useState is the most important hook, but not the only one. Here is an overview of the hooks you will meet most often.

useState, as we have seen, remembers a value between renders: the list of tasks, the text in a form field, or whether a dialog is open.

useEffect lets a component synchronise with something outside React, such as a server, a timer or a browser API. In our application, we use it to fetch tasks when the page opens. It is the topic of the next slide.

useRef keeps a value that survives renders but does not cause a new render when it changes. It is also how you get direct access to a DOM element, for example to put the cursor into the title input automatically.

useContext reads data that is shared by many components, such as the logged in user or the colour theme, without passing props through every level of the tree.

useMemo and useCallback cache the result of a calculation or a function between renders. They are performance tools, needed only in special cases. In twenty twenty five, the React team released a stable React Compiler, which can apply this kind of optimisation automatically, so in new projects you need them even less.

And finally, custom hooks. You can write your own function whose name starts with use, which calls other hooks. This is how you reuse stateful logic, and we will build one called use tasks in part five.

At the bottom are the rules of hooks. Call hooks only at the top level of a component or a custom hook, never inside a condition, a loop or a nested function. React identifies hooks by the order in which they are called, so this order must be the same in every render.`,
  },
  // 18 ────────────────────────────────────────────
  {
    type: "code", speaker: "B",
    title: "Side effects with useEffect",
    code: `import { useEffect, useState } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    // runs after the component appears
    const id = setInterval(
      () => setNow(new Date()), 1000);

    // cleanup: runs before removal
    return () => clearInterval(id);
  }, []);                // dependency array

  return <p>{now.toLocaleTimeString()}</p>;
}`,
    callouts: [
      { h: "Effect function", t: "Code that talks to the outside world." },
      { h: "Runs after render", t: "The screen is shown first, then the effect runs." },
      { h: "Cleanup", t: "Stop timers, cancel requests, remove listeners." },
      { h: "Dependencies", t: "Decide when the effect runs again." },
    ],
    notes: `Rendering must be pure, so where do we put code that talks to the outside world, such as starting a timer, subscribing to events, or fetching data from a server? The answer is the useEffect hook.

The example is a simple clock. It keeps the current time in state. Then it calls useEffect with two arguments: a function, called the effect, and an array, called the dependency array.

React runs the effect after the component has been rendered and shown on the screen. Our effect starts an interval timer that updates the time every second. Every update changes the state, so the clock renders again and shows the new time.

The effect returns another function. This is the cleanup function. React calls it before the component is removed from the screen, and also before running the effect again. Here, the cleanup stops the timer. Without it, the timer would keep running forever, even after the clock disappeared, which is a memory leak and a source of strange bugs. The same applies to event listeners and network requests: whatever an effect starts, its cleanup should stop.

The second argument, the dependency array, controls when the effect runs. Here it is empty, which means: run the effect only once, after the first render. We will see the other options on the next slide.

One remark: in development mode, React deliberately mounts components twice, to help you find effects without proper cleanup. So if you see your effect running twice during development, that is expected, and in production it runs once.`,
  },
  // 19 ────────────────────────────────────────────
  {
    type: "table", speaker: "B",
    title: "When does an effect run?",
    header: ["Dependency array", "Effect runs", "Example"],
    colW: [3.6, 4.3, 4.23], monoFirst: true,
    rows: [
      ["useEffect(fn, [])", "Once, after the first render", "Load all tasks when the page opens"],
      ["useEffect(fn, [taskId])", "After first render and whenever taskId changes", "Load details of the selected task"],
      ["useEffect(fn)", "After every render", "Rarely needed; easy to cause loops"],
    ],
    note: "List every prop and state value the effect reads. Don't use an effect for values you can calculate during rendering.",
    notes: `The dependency array decides how often an effect runs. There are three variants.

With an empty array, the effect runs only once, after the component first appears. This is the right choice for loading all tasks when the task page opens.

With values in the array, for example task id, the effect runs after the first render, and then again every time one of these values changes. Imagine a details page that shows one task. When the user navigates from task forty two to task forty three, the task id changes, and the effect loads the new task. Before running again, React calls the cleanup of the previous run, which is the right place to ignore or cancel the old request.

Without any array, the effect runs after every single render. This is rarely what you want. If such an effect also sets state, it causes a new render, which runs the effect again, and you have an infinite loop.

The rule for dependencies is simple: list every prop and every state value that the effect reads. The ESLint plugin for React hooks, which Vite projects include, checks this for you and warns about missing dependencies. Do not silence that warning; fix the code instead.

A final piece of advice from the official documentation: you might not need an effect. If a value can be calculated from props and state during rendering, for example the number of open tasks, just calculate it. Do not store it in a separate state and synchronise it with an effect. Effects are for synchronising with systems outside React, not for data flow inside React.

That is all for state and hooks. Now my teammate continues with forms and routing.`,
  },
  // 20 ────────────────────────────────────────────
  {
    type: "section", speaker: "A", section: "Part 4 – Forms and routing",
    num: "Part 4",
    title: "Forms and routing",
    subtitle: "Taking input and navigating between pages",
    notes: `Thank you. With state and effects we can now build interactive screens. A task manager needs two more things: a form to create tasks, and several pages, for example a list of tasks and a page with details of one task. In this part I will show controlled form inputs, validation and submission, and then navigation with React Router.`,
  },
  // 21 ────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "Controlled inputs",
    code: `function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("NORMAL");

  return (
    <form>
      <input value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task" />

      <select value={priority}
        onChange={(e) => setPriority(e.target.value)}>
        <option value="LOW">Low</option>
        <option value="NORMAL">Normal</option>
        <option value="HIGH">High</option>
      </select>
    </form>
  );
}`,
    callouts: [
      { h: "value from state", t: "React decides what the input shows." },
      { h: "onChange updates state", t: "Every keystroke calls the setter." },
      { h: "Single source of truth", t: "State always equals what the user sees." },
    ],
    notes: `In plain HTML, an input field keeps its own value, and you read it when the form is submitted. In React, the recommended approach is called a controlled input. The value of the field lives in React state, and the input simply displays it.

Look at the TaskForm component. It has two pieces of state: the title, starting as an empty string, and the priority, starting as normal.

The input element gets two props. Value is set to the title from state. And onChange is a function that receives the change event, reads the new text from e dot target dot value, and passes it to set title.

So when the user types a letter, the onChange handler runs, the state changes, the component renders again, and the input shows the new value. This happens on every keystroke, and it is fast enough that the user does not notice.

The select element works exactly the same way. Its value comes from the priority state, and onChange updates it. Checkboxes are similar, except that you use the checked prop and read e dot target dot checked.

Why go to this trouble? Because the state is now the single source of truth. At any moment, the title variable contains exactly what the user sees. This makes it easy to validate while typing, to disable the submit button when the title is empty, to clear the form after saving, or to fill the form with existing data when editing a task.

For very large forms, libraries such as React Hook Form exist, but they are built on the same ideas.`,
  },
  // 22 ────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "Validation and submitting a form",
    code: `const [error, setError] = useState(null);

function handleSubmit(e) {
  e.preventDefault();          // no reload
  const t = title.trim();
  if (t === "")
    return setError("Title is required");
  if (t.length > 100)
    return setError("Max 100 characters");
  onAdd({ title: t, priority });
  setTitle("");                // clear form
  setError(null);
}

<form onSubmit={handleSubmit}>
  {error && <p className="error">{error}</p>}
  <button disabled={!title.trim()}>Add</button>
</form>`,
    callouts: [
      { h: "preventDefault()", t: "Stop the browser from reloading the page." },
      { h: "Validate first", t: "Show a clear message next to the form." },
      { h: "Then submit and reset", t: "Pass data up, clear the fields." },
      { h: "Server validates too", t: "Client checks are for convenience only." },
    ],
    notes: `Now let us submit the form. We add one more piece of state, called error, which is null when everything is fine.

The handle submit function is connected to the form's onSubmit event, so it runs both when the user clicks the button and when they press enter.

The first line is very important: e dot prevent default. By default, submitting an HTML form makes the browser send a request and reload the whole page. In a single page application we do not want that, so we prevent the default behaviour.

Then we validate. We remove spaces from both ends of the title with trim. If the result is empty, we set an error message, title is required, and stop. If it is longer than one hundred characters, we set a different message. These rules match the API contract of the backend used in our course.

If the data is valid, we call onAdd, a prop received from the parent, with the new task data. Then we clear the title field by setting it to an empty string, and we clear the error.

In the JSX at the bottom, the error is displayed only when it exists, using the double ampersand technique from part two. The add button is disabled while the title is empty, which gives the user immediate feedback.

Remember one rule from security: validation in the browser is for the user's convenience. Anyone can bypass it and send a request directly to the server. So the backend must always validate the same rules again, and the frontend must be ready to display the error messages returned by the server, for example from a four hundred Bad Request response.`,
  },
  // 23 ────────────────────────────────────────────
  {
    type: "code", speaker: "A",
    title: "Routing with React Router",
    code: `import { BrowserRouter, Routes, Route,
         Link, useParams } from "react-router";

const App = () => (
  <BrowserRouter>
    <Link to="/tasks">Tasks</Link>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/tasks/:id" element={<TaskDetails />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

function TaskDetails() {
  const { id } = useParams();   // "42"
  return <h1>Task {id}</h1>;
}`,
    callouts: [
      { h: "<Route path element>", t: "Maps a URL to a component." },
      { h: ":id parameter", t: "Read it with useParams()." },
      { h: "<Link to>", t: "Navigate without reloading the page." },
      { h: "path=\"*\"", t: "Fallback page for unknown URLs." },
    ],
    notes: `A single page application still needs several pages with their own addresses, so that users can bookmark them, share them, and use the back button. React itself does not include routing. The standard library for this is React Router. The current major version is version eight, released in June twenty twenty six. Since version eight, everything is imported from the package react router; the older package name, react router dom, has been removed.

In App, we wrap everything in a BrowserRouter, which connects React to the browser's address bar and history.

Inside the Routes element we list Route elements. Each route maps a path to the component that should be shown. Slash shows the home page. Slash tasks shows the task list. Slash tasks slash colon id is a route with a parameter: it matches slash tasks slash forty two, slash tasks slash seven, and so on. The last route, with a star as the path, matches anything else, and shows a not found page.

The navigation bar uses Link instead of a normal anchor tag. A Link changes the URL and shows the new page without reloading the whole application, so the state is preserved and navigation is instant.

At the bottom, TaskDetails reads the parameter with the useParams hook. For the address slash tasks slash forty two, id is the string forty two. Note that it is a string, so convert it to a number if needed. The component can then use this id in an effect to load the task from the server.

React Router can also do much more, such as nested layouts and loading data before a page is shown, but these four elements are enough for most student projects.`,
  },
  // 24 ────────────────────────────────────────────
  {
    type: "cards", speaker: "A",
    title: "More routing tools",
    icons: ["FaRoute", "FaArrowRightToBracket", "FaLayerGroup", "FaServer"],
    cards: [
      { tag: "NAVLINK", h: "<NavLink>", t: "A link that knows when it is active, for highlighting the current menu item." },
      { tag: "USENAVIGATE", h: "useNavigate()", t: "Navigate from code, e.g. to /tasks/42 after a task is saved." },
      { tag: "NESTED ROUTES", h: "Layouts with <Outlet />", t: "A shared header and menu, with the page content rendered inside." },
      { tag: "HOSTING", h: "Rewrite to index.html", t: "The server must return index.html for every path, or refresh gives 404." },
    ],
    footer: "navigate(`/tasks/${created.id}`)",
    notes: `Here are four more routing tools that you will need in a real application.

NavLink works like Link, but it knows whether its address is the current page. You can use this to highlight the active item in the menu, for example by giving it a different colour.

useNavigate is a hook that returns a function for navigating from code. For example, after the user saves a new task and the server returns it with an id, we can call navigate with slash tasks slash and the new id, to open its details page. You see this call at the bottom of the slide.

Nested routes let you build layouts. You define a parent route with a layout component that contains a header and a menu, and inside the layout you place an Outlet element. The child routes are then rendered inside that outlet. This way, the header is written only once and stays on the screen while the content changes.

The last card is about hosting, and it is a problem that almost every student meets. In development, Vite handles all paths for you. But after deployment, if the user opens slash tasks slash forty two directly, or presses refresh on that page, the browser asks the server for that path. A simple static server does not have such a file, and returns four oh four. The solution is to configure the hosting with a rewrite rule, so that the server returns index dot html for every path, and React Router then shows the right page. Most static hosting platforms have a one line setting for single page applications. The course materials explicitly mention testing a page refresh after deployment, so remember this.`,
  },
  // 25 ────────────────────────────────────────────
  {
    type: "section", speaker: "B", section: "Part 5 – Fetching data",
    num: "Part 5",
    title: "Fetching and rendering tasks",
    subtitle: "Talking to a REST API with loading and error states",
    notes: `Thank you. Until now our tasks lived only in the browser. In a real application they are stored in a database behind a REST API, for example a Spring Boot or Javalin backend, or a backend as a service such as Supabase. In this final technical part, I will show how a React component fetches tasks, how to handle the four states of a data loading screen, how to package this logic in a custom hook, and how to create a task on the server and update the screen.`,
  },
  // 26 ────────────────────────────────────────────
  {
    type: "code", speaker: "B",
    title: "Fetching tasks in a component",
    code: `function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetch("/api/tasks")
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((d) => !ignore && setTasks(d))
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => { ignore = true; };
  }, []);
  …
}`,
    callouts: [
      { h: "Three state values", t: "data, loading, error." },
      { h: "Fetch in useEffect", t: "Runs once when the page opens." },
      { h: "Check res.ok", t: "fetch does not throw on 404 or 500." },
      { h: "ignore flag", t: "Skip results after the component is gone." },
    ],
    notes: `Here is the classic pattern for loading data in a component. Our TasksPage keeps three pieces of state: the tasks themselves, starting as an empty array; a loading flag, starting as true, because we start loading immediately; and an error, starting as null.

We fetch the data inside useEffect with an empty dependency array, so the request is sent once, when the page opens.

The fetch function sends a GET request to slash api slash tasks and returns a promise. In the first then, we receive the response. Here comes an important detail: fetch only fails on network errors. If the server answers with four oh four or five hundred, fetch still succeeds. So we check res dot ok ourselves, and if it is false, we throw an error with the status code. Otherwise we parse the body as JSON.

In the second then, we store the received array in state. If anything went wrong, the catch block stores the error message. And finally, whatever happened, we set loading to false.

Notice the ignore variable. If the user leaves the page before the response arrives, the component is removed. The cleanup function sets ignore to true, and the late response is simply ignored. In the case of an effect that depends on a task id, this also prevents an old, slow response from overwriting a newer one. This is called a race condition.

The URL is relative. During development, the Vite server can forward requests that start with slash api to your backend, using its proxy setting. In production, the address of the API usually comes from an environment variable.`,
  },
  // 27 ────────────────────────────────────────────
  {
    type: "cards", speaker: "B",
    title: "Four states of every data screen",
    icons: ["FaSpinner", "FaTriangleExclamation", "FaInbox", "FaListCheck"],
    cards: [
      { tag: "LOADING", h: "Loading…", t: "Spinner or skeleton while waiting. Disable buttons that depend on the data." },
      { tag: "ERROR", h: "Something went wrong", t: "Human-readable message and a Retry button. Never a blank page." },
      { tag: "EMPTY", h: "No tasks yet", t: "Explain what to do next: “Add your first task”." },
      { tag: "SUCCESS", h: "Show the data", t: "Render the list; keep it in sync after create, update and delete." },
    ],
    footer: "if (loading) … else if (error) … else if (tasks.length === 0) … else <TaskList />",
    notes: `Every screen that loads data can be in one of four states, and a good user interface handles all of them explicitly. Our course materials specifically ask for loading and error examples, so let us look at each.

Loading. While waiting for the server, show a spinner or a skeleton, which is a grey placeholder in the shape of the content. Disable buttons that need the data. Without a loading state, the user sees an empty list and thinks there are no tasks.

Error. If the request failed, show a clear, human readable message, such as could not load tasks, please check your connection, together with a retry button. Never leave the user with a blank page or a message only in the console. And never show technical details like stack traces.

Empty. The request succeeded, but there are no tasks. This is not an error. Show a friendly message explaining what to do next, for example: no tasks yet, add your first task.

Success. Finally, render the list. And keep it in sync: after creating, updating or deleting a task, the screen must show the new state without a manual refresh.

The line at the bottom shows how this looks in code. In the return part of the component, we check the states in order: if loading, return the spinner; else if there is an error, return the error message; else if the array is empty, return the empty state; and only otherwise return the TaskList.

Testing these states is easy with the browser developer tools: the network tab lets you slow down the connection to see the loading state, or block a request to see the error state.`,
  },
  // 28 ────────────────────────────────────────────
  {
    type: "code", speaker: "B",
    title: "A custom hook: useTasks",
    code: `export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    return api.getTasks()
      .then(setTasks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  return { tasks, setTasks, loading,
           error, reload: load };
}
// any component:
const { tasks, loading, error, reload } = useTasks();`,
    callouts: [
      { h: "Name starts with use", t: "It may call other hooks." },
      { h: "Hides the details", t: "Components get just data and flags." },
      { h: "api module", t: "All fetch calls and URLs in one file." },
      { h: "reload", t: "Used by the Retry button." },
    ],
    notes: `The fetching code from the previous slide works, but it is long, and we would have to repeat it in every page that needs tasks. React's answer is a custom hook.

A custom hook is simply a function whose name starts with use and which calls other hooks. Here we move all the loading logic into a function called use tasks, in its own file in a hooks folder.

Inside, we have the same three state values: tasks, loading and error. The load function sets loading to true, clears any old error, and calls get tasks from a small api module. When the data arrives, it is stored with set tasks; on failure, the error message is stored; and finally loading is set to false. We wrap load in useCallback, so that it keeps the same identity between renders and can safely be used as a dependency.

An effect calls load when the component using the hook appears.

The hook returns an object with everything a component needs: the tasks, the setter, the two flags, and a reload function, which is perfect for the retry button on the error screen.

Look at the last line. Any component can now load tasks with a single line of code. The component does not know anything about fetch, URLs, or JSON. It only receives data and flags.

The api module mentioned on the slide is another good practice: put all fetch calls and URLs in one file, with functions like get tasks, create task and delete task. If the backend address or the error format changes, you modify one file. For larger applications, libraries such as TanStack Query provide caching and automatic refetching on top of this idea.`,
  },
  // 29 ────────────────────────────────────────────
  {
    type: "code", speaker: "B",
    title: "Creating a task and updating the list",
    code: `// api.js
export async function createTask(task) {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  if (!res.ok) {
    const p = await res.json().catch(() => ({}));
    throw new Error(p.detail ?? "Could not save");
  }
  return res.json();          // 201 + created task
}

// TasksPage.jsx
async function handleAdd(data) {
  try {
    const created = await createTask(data);
    setTasks((prev) => [...prev, created]);
  } catch (e) { setError(e.message); }
}`,
    callouts: [
      { h: "POST + JSON body", t: "Method, Content-Type, stringify." },
      { h: "Show server errors", t: "Read the message from a 400 response." },
      { h: "Use the server's copy", t: "It contains the generated id." },
      { h: "Functional update", t: "Append to the latest list." },
    ],
    notes: `Finally, let us create a task on the server and update the screen.

At the top is the create task function in our api module. It uses async and await, which make asynchronous code read like normal code. We call fetch with the method POST, a Content Type header saying that we send JSON, and the body, which is our task object converted to text with JSON dot stringify.

Again, we check res dot ok. If the server rejected the task, for example with four hundred Bad Request because the title was empty, we try to read the error body and throw an error with the server's detail message, or a general message if the body cannot be parsed. If everything went well, the server answered two oh one Created, and we return the parsed body, which is the task as it was saved.

At the bottom is the handler in TasksPage, the function we pass to the form as on add. It awaits create task, and then updates the state. Two details matter here.

First, we add the task returned by the server, not the data from the form. The server's copy contains the id generated by the database, and any default values, so the list and the database stay consistent.

Second, we use the functional form of the setter: previous list, arrow, a new array with the previous tasks plus the created one. Because the request took some time, other updates may have happened in the meantime, and the functional form always works with the latest list.

If the request fails, we store the error, and the user sees the message. Updating, toggling and deleting tasks follow exactly the same pattern, with PUT, PATCH and DELETE.`,
  },
  // 30 ────────────────────────────────────────────
  {
    type: "layers", speaker: "B", section: "Part 6 – Good practice",
    title: "Architecture of a React frontend",
    layers: [
      { h: "Pages (routes)", t: "TasksPage, TaskDetails, NotFound" },
      { h: "Components", t: "TaskList, TaskItem, TaskForm" },
      { h: "Hooks", t: "useTasks, useTask(id)" },
      { h: "API module", t: "getTasks, createTask, deleteTask" },
      { h: "REST API + database", t: "JSON over HTTP" },
    ],
    sideLabels: [{ text: "UI", y: 0.85 }, { text: "fetch", y: 3.95 }],
    points: [
      "Each layer has one responsibility",
      "Components never call fetch directly",
      "Backend URL in an environment variable",
      "Same structure scales from a student project to production",
    ],
    notes: `Let us put everything together in one architecture diagram for a React frontend.

At the top are pages, one for each route: the task list page, the task details page, and the not found page. Pages are the smart components that decide which data a screen needs.

Pages are built from components, such as TaskList, TaskItem and TaskForm. These mostly receive props and report events, as we saw in part two.

Data logic lives in hooks, such as use tasks for the list, and use task with an id for one task. They hold the state for loading, errors and data.

Hooks call the API module, which is the only place that knows about fetch, URLs and HTTP status codes.

And at the bottom is the backend: a REST API that exchanges JSON over HTTP and stores data in a database.

The four rules on the right summarise the design. Each layer has one responsibility. Components never call fetch directly, they use hooks. The address of the backend is not hard coded, but comes from an environment variable, for example a variable starting with VITE underscore, which Vite exposes to the frontend at build time. Never put secrets such as database passwords there, because everything in the frontend can be read by any visitor.

This structure is simple enough for a student project, and it is essentially the same one used in large production applications. If you later add authentication, caching or tests, each change goes into one clear place.`,
  },
  // 31 ────────────────────────────────────────────
  {
    type: "mistakes", speaker: "A",
    title: "Common mistakes and how to avoid them",
    items: [
      ["Mutating state: tasks.push(t)", "New array: [...tasks, t]"],
      ["Missing key or key={index}", "key={task.id}"],
      ["fetch directly in the component body", "Fetch inside useEffect or a hook"],
      ["Missing or wrong effect dependencies", "List every value; follow ESLint"],
      ["Ignoring res.ok and loading/error", "Handle all four UI states"],
      ["Hooks inside if or loops", "Call hooks at the top level only"],
      ["Copying props into state", "Use props directly or calculate"],
      ["Refresh on /tasks/42 gives 404", "SPA rewrite to index.html"],
    ],
    notes: `Thank you. Before we summarise, here is a checklist of the mistakes we see most often in student React projects, with the correct alternative for each.

Mutating state, for example pushing into the tasks array. Always create a new array or object instead.

A missing key, or the array index as key, in a list that can change. Use the stable id from the data.

Calling fetch directly in the body of the component. The body runs on every render, so this sends a request on every render, and if the result is stored in state, it creates an endless loop. Fetch inside useEffect, or better, inside a custom hook.

Missing or wrong dependencies in useEffect, which lead to stale data or infinite loops. List every value the effect uses, and follow the ESLint warnings.

Ignoring res dot ok and not handling loading and error. Always handle all four states of the screen.

Calling hooks inside an if statement or a loop. Hooks must be called at the top level, in the same order in every render.

Copying props into state, for example useState of props dot title. The state is initialised only once and does not follow later changes of the prop. Use the prop directly, or calculate what you need during rendering.

And finally, a four oh four error when refreshing a page after deployment. Configure the hosting to return index dot html for every path.

If your project avoids these eight mistakes, it is already in very good shape.`,
  },
  // 32 ────────────────────────────────────────────
  {
    type: "tools", speaker: "A",
    title: "Tools and testing",
    icons: ["FaReact", "FaChrome", "FaBroom", "FaVial"],
    code: `// TaskItem.test.jsx (Vitest + Testing Library)
test("calls onToggle on click", async () => {
  const onToggle = vi.fn();
  render(<TaskItem title="Prepare slides"
           done={false} onToggle={onToggle} />);

  expect(screen.getByText("Prepare slides"))
    .toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("checkbox"));

  expect(onToggle).toHaveBeenCalledTimes(1);
});`,
    tools: [
      { h: "React Developer Tools", t: "Browser extension: inspect components, props, state." },
      { h: "Browser DevTools", t: "Console errors, Network tab, slow 3G for loading states." },
      { h: "ESLint + hooks plugin", t: "Catches missing keys and dependencies early." },
      { h: "Vitest + Testing Library", t: "Test components the way users use them." },
    ],
    notes: `Here are the tools that make React development much easier.

React Developer Tools is a free browser extension. It adds a tab to the developer tools where you can see the component tree, and inspect and even edit the props and state of every component. When the screen shows something unexpected, this is the first place to look.

The normal browser developer tools are just as important. The console shows React's warnings, for example about missing keys. The network tab shows every request to the API with its status code and JSON body, and lets you simulate a slow connection to test your loading states.

ESLint with the React hooks plugin analyses your code while you write it, and catches missing keys, wrong effect dependencies and violations of the rules of hooks before you even run the application.

And finally, automated tests. On the left is an example using Vitest, a test runner that works naturally with Vite, together with React Testing Library. The test renders TaskItem with a title and a fake on toggle function created with vi dot fn. Then it checks that the title is visible on the screen, simulates a user clicking the checkbox, and asserts that on toggle was called exactly once.

Notice that the test finds elements the way a user would: by visible text, and by role, such as checkbox. It does not depend on internal details like class names or state variables. This is the philosophy of Testing Library: the more your tests resemble the way your software is used, the more confidence they give you.

Now my teammate will summarise the presentation.`,
  },
  // 33 ────────────────────────────────────────────
  {
    type: "summary", speaker: "B",
    title: "Summary",
    icons: ["FaPuzzlePiece", "FaArrowsRotate", "FaCloudArrowDown"],
    takeTitle: "Three things to remember",
    cols: [
      { h: "Components", t: "Functions that return JSX. Data comes in as read-only props; lists need keys." },
      { h: "State & hooks", t: "useState triggers re-renders; update immutably; useEffect syncs with the outside world." },
      { h: "Real apps", t: "Controlled forms, React Router, fetch with loading, error, empty and success states." },
    ],
    takeaways: [
      "UI is a function of state: change the state, never the DOM",
      "Data flows down as props, events flow up as callbacks",
      "Every data screen handles loading, error, empty and success",
    ],
    notes: `Let us summarise what we have learned about React.

First, components. A React application is a tree of components, and each component is a function that returns JSX. Data comes into a component through props, which are read only. Lists are rendered with map, and every list item needs a stable key.

Second, state and hooks. The useState hook stores values that change over time, and calling its setter makes React render the component again. State must be updated immutably, with new arrays and objects. The useEffect hook synchronises a component with the outside world, such as a timer or a server, and its dependency array controls when it runs. Custom hooks let us reuse this logic.

Third, real applications. Forms use controlled inputs, where React state is the single source of truth, and are validated before sending. React Router maps URLs to pages. And data is fetched from a REST API, with a clear user interface for loading, error, empty and success states.

If you remember only three sentences, let them be these. The user interface is a function of the state: you change the state, never the page directly. Data flows down as props, and events flow up as callbacks. And every screen that loads data handles loading, error, empty and success.

With these fundamentals, you are ready to build the frontend of your semester project, connect it to a Java or Python backend, and continue with more advanced topics such as testing, authentication and deployment.`,
  },
  // 34 ────────────────────────────────────────────
  {
    type: "refs", speaker: "B",
    title: "References",
    refs: [
      "React documentation – react.dev/learn (Quick Start, Thinking in React)",
      "React reference – useState, useEffect, useRef, useContext (react.dev/reference/react)",
      "“You Might Not Need an Effect” – react.dev/learn/you-might-not-need-an-effect",
      "React 19.3 release notes – react.dev/blog (September 2026)",
      "React Router documentation, v8 – reactrouter.com",
      "Vite – Getting Started – vite.dev/guide",
      "MDN Web Docs – Fetch API, Array.map/filter, spread syntax",
      "Testing Library – testing-library.com/docs/react-testing-library/intro",
      "Vitest – vitest.dev",
      "Course materials: Team Project – IT, Presentation Topics (B07)",
    ],
    notes: `Here are the sources we used. The most important one is the official React documentation at react dot dev. Its learn section, especially the quick start and the chapter called thinking in React, is an excellent free course, and its reference section describes every hook in detail. We also strongly recommend the article you might not need an effect, which explains when effects are the wrong tool.

For routing, we used the official React Router documentation for version eight, and for the project setup, the Vite guide. MDN Web Docs from Mozilla explain the fetch API and the JavaScript array methods and spread syntax we used throughout the presentation. For testing, see the documentation of Testing Library and Vitest.

All links are listed in the README file of our GitHub repository, together with the slides and this recording.`,
  },
  // 35 ────────────────────────────────────────────
  {
    type: "end", speaker: "A",
    title: "Thank you",
    subtitle: "Questions?",
    notes: `That brings us to the end of our presentation on React fundamentals. We started with the idea that the user interface is a function of the state, built a task manager step by step from components and props, made it interactive with state and hooks, added forms and routing, and finally connected it to a REST API with proper loading and error handling.

We hope this gives you a solid foundation for your own React projects. The slides with full speaker notes and the link to this recording are available in our GitHub repositories. Thank you very much for your attention.`,
  },
];
