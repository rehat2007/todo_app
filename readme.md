# My To-Do List

A beginner-friendly To-Do List app built with **React** and **Vite**.

Add tasks, edit them inline, mark them as done, delete them, and keep everything saved in the browser with `localStorage`. Tasks stay in place after a page refresh.

## Features

- Add a task with the **Add** button or by pressing **Enter**
- Ignore empty or spaces-only tasks
- Mark tasks as done / not done
- Edit a task inline and save or cancel the change
- Delete tasks
- See how many tasks are still left
- Save everything automatically in `localStorage`
- Responsive, card-style layout

## Built with

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- Plain CSS
- Browser `localStorage`
- [Oxlint](https://oxc.rs/) for linting

## Getting started

### Prerequisites

Install **Node.js 20.19+** (LTS recommended), which includes `npm`.

Check your versions:

```powershell
node -v
npm -v
```

### Install and run

From the project root:

```powershell
npm install
npm run dev
```

Open the URL Vite prints, usually:

```text
http://localhost:5173
```

The dev server reloads the page automatically whenever you save a file.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with Oxlint |

## Project structure

```text
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx     # Input + Add button
│   │   ├── TodoItem.jsx     # One task: checkbox, Edit, Delete
│   │   └── TodoList.jsx     # Loops over all todos
│   ├── App.css              # App styles
│   ├── App.jsx              # Owns the todo state and actions
│   ├── index.css            # Global styles
│   └── main.jsx             # Starts the React app
├── index.html
├── package.json
└── vite.config.js
```

## How it works

### The todo shape

Each task is a plain object:

```js
{
  id: "3f2a8c1e-...", // unique id, also used as the React key
  text: "Buy milk",
  done: false
}
```

### Data flows down, events flow up

```text
App                  ← owns todos and all update logic
├── TodoForm         ← calls onAdd(text)
└── TodoList         ← renders one TodoItem per todo
    └── TodoItem     ← calls onToggle, onEdit, onDelete
```

- `App` keeps the full `todos` array in `useState`.
- Child components receive data and action functions through **props**.
- When something happens, the child calls the function it received, and `App` updates the state.

### State updates are immutable

The app never changes an existing todo directly. Instead it creates new arrays and objects:

- `.map()` updates one task.
- `.filter()` removes one task.
- `{ ...todo, done: !todo.done }` copies a task before changing it.

This is the standard React pattern and makes updates predictable.

### Saving with localStorage

`App` reads saved tasks once using a **lazy `useState` initializer**, then writes them back whenever `todos` changes:

```jsx
useEffect(() => {
  localStorage.setItem("my-todos", JSON.stringify(todos));
}, [todos]);
```

The saved value is a JSON string under the `my-todos` key.

To inspect or clear it, open DevTools → **Application** → **Local Storage** → your app URL.

## React concepts practiced

- Components and props
- `useState`
- `useEffect`
- Lazy state initialization
- Controlled inputs and forms
- Rendering lists with `.map()` and `key`
- Immutable state updates with `.map()`, `.filter()`, and spread
- Lifting state up
- Conditional rendering (normal mode vs. edit mode)

## Notes

- `crypto.randomUUID()` is available in modern browsers on `localhost` and HTTPS. If you deploy over plain HTTP, replace it with another unique-id method.
- `localStorage` is per browser and per site. Clearing site data removes the saved tasks.
- With React `StrictMode` in development, effects can run twice. That is expected and harmless here.

## Purpose

This project is part of a React learning course. It is intentionally written with clear comments and small components so beginners can follow how data and events move through a React app.
