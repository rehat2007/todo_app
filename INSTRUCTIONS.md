# Build a To-Do List App — Beginner's Step-by-Step Guide

You are going to build this:

> **To-Do List App** — add, edit, delete, and mark tasks as done. Tasks are saved in `localStorage`, so they survive a page refresh.

Along the way you will use: **components, props, `useState`, `useEffect`, forms, lists, and keys**.

The guide assumes you have never built a React app before. Follow the steps in order and run the app after each big step. If something breaks, the **Troubleshooting** section at the end covers the usual suspects.

---

## What you are building

A single page with:

1. An input + **Add** button at the top.
2. A list of tasks.
3. Each task can be:
   - checked / unchecked (done),
   - edited inline,
   - deleted.
4. Everything is saved automatically to the browser.

### The component tree

```
App                  ← owns the todos state and all the logic
├── TodoForm         ← input + Add button (calls onAdd)
└── TodoList         ← loops over todos
    └── TodoItem     ← one task: checkbox, text, Edit, Delete
```

**Data flows down** through props (`todos`, `onAdd`, `onToggle`, ...).
**Events flow up**: a child calls a function it received as a prop, and `App` updates the state.

### The shape of one todo

```js
{
  id: "3f2a...",   // unique, used as the React key
  text: "Buy milk",
  done: false
}
```

Keep this shape in mind — every step below uses it.

---

## Step 0 — Install the tools

You need **Node.js** (which comes with `npm`).

1. Go to <https://nodejs.org> and install the **LTS** version.
2. Close and reopen your terminal (PowerShell).
3. Check that both work:

```powershell
node -v
npm -v
```

You should see version numbers (for example `v22.x.x` and `10.x.x`). If you get "not recognized", Node is not installed correctly or the terminal was not restarted.

> **Windows tip:** if PowerShell says running `npm` is blocked (an execution-policy error), either use `npm.cmd` instead of `npm`, or run this once:
>
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
> ```

---

## Step 1 — Create the React project

In your terminal, go to the folder where you keep projects, then run:

```powershell
npm create vite@latest todo-app -- --template react
```

- If it asks to install `create-vite`, press **y** and Enter.
- This creates a folder called `todo-app`.

Now move into it, install the dependencies, and start the dev server:

```powershell
cd todo-app
npm install
npm run dev
```

Open the URL it prints (usually <http://localhost:5173>). You should see the default Vite + React page. **Leave this terminal running** while you work — it reloads the page whenever you save a file.

### Clean up the starter files

Open the `todo-app` folder in VS Code (`code .` works if VS Code is installed).

1. Delete these files/folders — you do not need them:
   - `src/App.css` content will be **replaced**, so keep the file.
   - `src/assets/` (optional to delete).
2. Open `index.html` and change the `<title>` to:

```html
<title>My To-Do List</title>
```

3. Replace the contents of `src/index.css` with:

```css
* {
  box-sizing: border-box;
}

:root {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: #1f2937;
  background-color: #eef2ff;
}

body {
  margin: 0;
  min-height: 100vh;
}

button,
input {
  font: inherit;
}
```

4. Replace `src/main.jsx` with:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

> `StrictMode` makes React double-check some things in development. It can make some code run twice in dev mode — that is normal and does not happen in production.

### Create the component folder

Create a new folder `src/components` and leave it empty for now.

**Checkpoint:** the page is blank/white with no errors in the terminal. That is expected — we have not built the UI yet.

---

## Step 2 — Start `App` with state

`App` is the "brain". It holds the list of todos and passes data/functions to its children.

Replace `src/App.jsx` with:

```jsx
import { useState } from "react";
import "./App.css";

function App() {
  // todos is the current list. setTodos updates it.
  // The starting value is an empty array.
  const [todos, setTodos] = useState([]);

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      {/* Temporary: prove the state exists */}
      <p>You have {todos.length} task(s).</p>
    </main>
  );
}

export default App;
```

Save. You should see the heading and "You have 0 task(s)."

**Why this matters:** `useState` gives React a value it remembers between renders. When you call `setTodos`, React re-renders `App` with the new value.

**Heads-up:** your editor may warn that `setTodos` is unused. That is fine — we use it in Step 4.

---

## Step 3 — Build the `TodoForm` component

The form is responsible for:

- keeping track of what the user types,
- preventing the browser's default form reload,
- calling the `onAdd` function it receives as a **prop** with the new task text,
- clearing the input.

Create `src/components/TodoForm.jsx`:

```jsx
import { useState } from "react";

// onAdd is a prop: a function passed in by App.
function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    const trimmed = text.trim(); // ignore spaces-only input
    if (!trimmed) return;

    onAdd(trimmed); // tell App "a new task was added"
    setText(""); // clear the input
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        value={text} // controlled input: React owns the value
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs to be done?"
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
```

### The important ideas here

- **Controlled input:** `value={text}` plus `onChange` means the input always displays what is in state. This is the standard React form pattern.
- **`onSubmit` on the `<form>`** (not `onClick` on the button) means pressing **Enter** also works.
- **`event.preventDefault()`** stops a real page navigation, which would wipe your state.
- **`onAdd` is a prop.** The child does not know or care what `onAdd` does — `App` decides.

**Checkpoint:** the component is not visible yet because `App` does not use it. That is the next step.

---

## Step 4 — Connect the form and add todos

Update `src/App.jsx`:

```jsx
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(), // unique id for React keys
      text: text,
      done: false,
    };

    // Add the new todo at the top.
    // Use the "updater function" form so we never lose an update.
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      <TodoForm onAdd={addTodo} />

      {/* Temporary plain list, so you can see the data */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
```

Save and try it: type a task, click **Add** (or press Enter). It appears in the list.

> `crypto.randomUUID()` is built into modern browsers. It works on `http://localhost` and HTTPS. If you ever see an error that it is undefined, replace it with `Date.now().toString()` — but on localhost you will not need to.

### Why `key={todo.id}`?

React uses keys to tell list items apart. Using the todo's `id` is safe. Do **not** use the array index as the key — when you delete or reorder items, indexes change and React can mix up the wrong rows.

**Checkpoint:** adding tasks works. They disappear on refresh for now — that is fixed in Step 8.

---

## Step 5 — Split the list into `TodoList` and `TodoItem`

Right now `App` renders the list itself. Let's follow the component tree: `App → TodoList → TodoItem`.

### 5a. Create `src/components/TodoItem.jsx`

Start with display only — no buttons yet:

```jsx
function TodoItem({ todo }) {
  return (
    <li className="todo-item">
      <span className={todo.done ? "done" : ""}>{todo.text}</span>
    </li>
  );
}

export default TodoItem;
```

### 5b. Create `src/components/TodoList.jsx`

```jsx
import TodoItem from "./TodoItem";

function TodoList({ todos }) {
  if (todos.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        // key belongs on the element created inside map()
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;
```

### 5c. Use it in `src/App.jsx`

```jsx
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text,
      done: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      <TodoForm onAdd={addTodo} />

      <TodoList todos={todos} />
    </main>
  );
}

export default App;
```

**Checkpoint:** the app behaves the same, but the code is now split into focused pieces:

- `App` owns data and logic.
- `TodoList` decides whether to show the empty message and loops over data.
- `TodoItem` renders one task.

This is the **container vs. presentational** pattern. It keeps components small.

---

## Step 6 — Mark tasks done and delete them

Both actions change the `todos` array in `App`. **Never mutate state directly** (no `todos.push(...)`, no `todo.done = true`). Create a new array/object instead.

### 6a. Add the handlers in `src/App.jsx`

```jsx
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text,
      done: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done } // copy, then flip done
          : todo,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      <TodoForm onAdd={addTodo} />

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  );
}

export default App;
```

What the array methods do:

- `.map()` builds a **new array**, changing only the matching todo.
- `{ ...todo, done: !todo.done }` copies the todo and overrides `done`.
- `.filter()` builds a **new array** without the deleted todo.

### 6b. Pass the handlers through `TodoList`

Replace `src/components/TodoList.jsx` with:

```jsx
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
```

### 6c. Add checkbox + Delete to `TodoItem`

Replace `src/components/TodoItem.jsx` with:

```jsx
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label className={todo.done ? "done" : ""}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>

      <div className="actions">
        <button type="button" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
```

### Why `onChange={() => onToggle(todo.id)}` and not `onToggle(todo.id)`?

`onChange` expects a function. Writing `onToggle(todo.id)` would **call it immediately during render**. The arrow function waits until the user actually clicks/checks.

**Checkpoint:** adding, checking, and deleting all work. Refreshing still loses everything.

---

## Step 7 — Edit a task inline

Editing is **local UI state**, so it belongs in `TodoItem`, not `App`. `TodoItem` needs:

- `isEditing` — should we show an input instead of text?
- `draft` — the text being edited (so Cancel can discard it).

Replace `src/components/TodoItem.jsx` with:

```jsx
import { useState } from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function startEditing() {
    setDraft(todo.text); // start from the current text
    setIsEditing(true);
  }

  function handleEditSubmit(event) {
    event.preventDefault();

    const trimmed = draft.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
  }

  // --- Edit mode ---
  if (isEditing) {
    return (
      <li className="todo-item">
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="Edit task"
            autoFocus
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  // --- Normal mode ---
  return (
    <li className="todo-item">
      <label className={todo.done ? "done" : ""}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>

      <div className="actions">
        <button type="button" onClick={startEditing}>
          Edit
        </button>
        <button type="button" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
```

Then add the `editTodo` handler in `src/App.jsx` and pass it down:

```jsx
  function editTodo(id, newText) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo,
      ),
    );
  }
```

And update the `<TodoList>` call:

```jsx
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
```

Finally, pass `onEdit` through `TodoList`. The full file becomes:

```jsx
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
```

### Concepts to notice

- `isEditing` is **per item** because each `TodoItem` has its own state. Editing one task does not put the others into edit mode.
- The **Cancel** button has `type="button"`. Inside a form, the default button type is `submit`, so without this it would save instead of cancel.
- `autoFocus` puts the cursor in the input as soon as edit mode opens.
- **Save** validates with `trim()` and closes edit mode either way.

**Checkpoint:** edit a task, change the text, save. Edit another one and press Cancel — it should keep the old text.

---

## Step 8 — Persist with `localStorage`

`localStorage` stores strings in the browser permanently (until the user clears site data). Three things to know:

1. Read once when the app starts → `useState` initializer.
2. Write whenever `todos` changes → `useEffect`.
3. Convert with `JSON.stringify` / `JSON.parse`, because `localStorage` only stores strings.

Replace `src/App.jsx` with the final version:

```jsx
import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

const STORAGE_KEY = "my-todos";

function App() {
  // Pass a FUNCTION to useState so this runs only on the first render.
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      // If the saved data is corrupted, start clean instead of crashing.
      return [];
    }
  });

  // Whenever todos changes, save it.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text,
      done: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function editTodo(id, newText) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo,
      ),
    );
  }

  const tasksLeft = todos.filter((todo) => !todo.done).length;

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      <TodoForm onAdd={addTodo} />

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      <footer>
        {tasksLeft} of {todos.length} task(s) left
      </footer>
    </main>
  );
}

export default App;
```

### Why the function form of `useState`?

`useState(() => ...)` is a **lazy initializer**. It runs only on the first render. If you wrote `useState(JSON.parse(...))` directly, the parse would run on every render — wasteful, and it would re-read stale data. This pattern is standard for reading from `localStorage`.

### Why `[todos]` in `useEffect`?

The second argument is the **dependency array**. The effect runs after the first render and again whenever `todos` changes. Without it, the effect runs after every render.

> In development with `StrictMode`, effects run twice. Writing the same string to `localStorage` twice is harmless, so you can ignore the double run. Do not "fix" it by removing `StrictMode`.

**Checkpoint:** add a few tasks, check some off, edit one, then **refresh the page**. Everything should still be there.

---

## Step 9 — Make it look nice

Replace `src/App.css` with:

```css
.app {
  max-width: 560px;
  margin: 48px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.1);
}

.app h1 {
  margin-top: 0;
  text-align: center;
}

/* --- Add form --- */
.todo-form {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.todo-form input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

.todo-form input:focus {
  outline: 2px solid #6366f1;
  outline-offset: 1px;
  border-color: transparent;
}

button {
  padding: 10px 14px;
  border: 0;
  border-radius: 8px;
  background: #6366f1;
  color: #ffffff;
  cursor: pointer;
}

button:hover {
  background: #4f46e5;
}

/* --- List --- */
.todo-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.todo-item label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  min-width: 0;
}

.todo-item .done {
  text-decoration: line-through;
  color: #94a3b8;
}

.todo-item .actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.todo-item .actions button {
  background: #eef2ff;
  color: #4338ca;
  padding: 6px 10px;
  font-size: 0.85rem;
}

.todo-item .actions button:hover {
  background: #e0e7ff;
}

/* --- Edit mode --- */
.edit-form {
  display: flex;
  gap: 8px;
  width: 100%;
}

.edit-form input {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

.edit-form button[type="button"] {
  background: #e2e8f0;
  color: #334155;
}

.edit-form button[type="button"]:hover {
  background: #cbd5e1;
}

.empty {
  text-align: center;
  color: #64748b;
}

.app footer {
  margin-top: 20px;
  text-align: center;
  font-size: 0.85rem;
  color: #64748b;
}
```

Save and check the app at desktop width. Narrow the browser window — the layout should stay usable because the form and rows use `flex`.

---

## Final check — test like a user

Go through this list. Every item should pass:

- [ ] Add a task with the button.
- [ ] Add a task by pressing **Enter**.
- [ ] Adding only spaces does nothing.
- [ ] The new task appears at the **top**.
- [ ] Check a task → text gets struck through and the count updates.
- [ ] Uncheck it → it goes back to normal.
- [ ] Edit a task → **Save** keeps the new text.
- [ ] Edit a task → **Cancel** keeps the old text.
- [ ] Delete a task → it disappears.
- [ ] Delete the last task → "No tasks yet" message appears.
- [ ] Refresh → all tasks and their done states are still there.
- [ ] Close the tab, reopen <http://localhost:5173> → tasks are still there.
- [ ] Open DevTools → **Application** → **Local Storage** → `http://localhost:5173` → you see the `my-todos` key with JSON.

If all of that works, you have built the complete app from the README.

---

## What you practiced (quick recap)

| Concept | Where it appeared |
| --- | --- |
| **Components** | `App`, `TodoForm`, `TodoList`, `TodoItem` |
| **Props** | `todos`, `onAdd`, `onToggle`, `onDelete`, `onEdit`, `todo` |
| **`useState`** | `todos` in `App`; `text` in `TodoForm`; `isEditing` + `draft` in `TodoItem` |
| **`useEffect`** | Saving `todos` to `localStorage` |
| **Forms** | Controlled inputs, `onSubmit`, `preventDefault` |
| **Lists and keys** | `todos.map(...)` with `key={todo.id}` |
| **Immutable updates** | `.map`, `.filter`, spread `{ ...todo }` |
| **Lifting state up** | All todo data lives in `App`; children report events via callbacks |

---

## Common beginner mistakes to avoid

1. **Mutating state:** `todos.push(newTodo)` will not re-render. Always call `setTodos` with a new array.
2. **Calling a handler while rendering:** `onClick={onDelete(todo.id)}` runs immediately. Use `onClick={() => onDelete(todo.id)}`.
3. **Using array indexes as keys:** use `todo.id`. Indexes break after delete/reorder.
4. **Forgetting `event.preventDefault()`:** the page reloads and state resets.
5. **Missing `import`:** every component used in JSX must be imported at the top of the file.
6. **Wrong paths:** from `src/components/`, `./TodoItem` is correct; `./components/TodoItem` is not.
7. **Editing `props`:** children must not assign to `todo.done`. They call `onToggle` and let `App` update the state.
8. **`checked` without `onChange`:** React warns. Always pair a controlled checkbox with an `onChange`.
9. **A button inside a form defaults to submit:** add `type="button"` to Cancel/Delete buttons inside forms.

---

## Troubleshooting

### The page is blank

- Look at the terminal where `npm run dev` is running — a red error usually names the file and line.
- Open the browser console (F12) for the real error message.
- A blank page is almost always a bad import path, a syntax error, or a component with no/default export.

### "npm is not recognized"

Node is not installed, or the terminal was opened before installation. Install Node LTS, close the terminal, open a new one.

### PowerShell says scripts are disabled

Use `npm.cmd` instead of `npm`, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.

### My changes do not appear

- Make sure you saved the file (Ctrl+S).
- Check the dev server terminal for errors; Vite stops updating while there is a syntax error.
- Hard refresh with Ctrl+Shift+R.

### Tasks do not persist

- Check DevTools → Application → Local Storage. If the key is missing, the `useEffect` did not run — check that it is inside `App` and has `[todos]`.
- Private/incognito windows can block or clear storage.
- If you previously saved bad data, clear the site's storage, then refresh.

### `crypto.randomUUID is not a function`

It is available on `localhost` and HTTPS in modern browsers. If you opened `index.html` directly from disk, use the dev server (`npm run dev`), or temporarily use `Date.now().toString()` as the id.

### "Each child in a list should have a unique key"

You removed or misplaced `key`. It must be on the top-level element returned inside `.map()`: `<TodoItem key={todo.id} ... />`.

### `JSON.parse` error on startup

The stored value is not valid JSON (often from an older experiment). The final code catches this. You can also clear the `my-todos` key in DevTools → Application.

### Everything renders twice in the console / effects run twice

That is `StrictMode` in development. It is intentional. Keep it.

---

## Optional challenges (after the app works)

1. **Filter buttons:** All / Active / Done. Keep a `filter` state and derive the visible list.
2. **"Clear completed" button:** `setTodos((prev) => prev.filter((t) => !t.done))`.
3. **Edit on double-click:** add `onDoubleClick={startEditing}` to the task text.
4. **Due dates:** extend the todo shape with `dueDate` and add a date input in the form.
5. **Better empty state:** show a different message when there are tasks but all are done.
6. **Accessibility:** wrap each row in a `<fieldset>`/`<legend>` or add clearer `aria-label`s to Edit/Delete buttons (include the task text).

---

## Where each file lives (final structure)

```
todo-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── App.css
    └── components/
        ├── TodoForm.jsx
        ├── TodoList.jsx
        └── TodoItem.jsx
```

That is the whole project. No backend, no database, no accounts — just React and the browser.
