# My To-Do List

A beginner-friendly To-Do List app built with React and Vite.

## Features

- Add tasks with the button or by pressing Enter
- Mark tasks as done / not done
- Edit tasks inline
- Delete tasks
- Save everything in `localStorage`, so tasks survive a page refresh

## Run it locally

From this folder (`todo-app`):

```powershell
npm install
npm run dev
```

Open the URL Vite prints, usually <http://localhost:5173>.

## Build for production

```powershell
npm run build
npm run preview
```

## Project structure

```
src/
├── main.jsx              # Starts the React app
├── index.css             # Global page styles
├── App.jsx               # Owns the todo state and all actions
├── App.css               # App styles
└── components/
    ├── TodoForm.jsx      # Input + Add button
    ├── TodoList.jsx      # Loops over todos
    └── TodoItem.jsx      # One task: checkbox, Edit, Delete
```

## What you practice

- Components and props
- `useState` and `useEffect`
- Controlled forms
- Rendering lists with `map()` and `key`
- Immutable state updates with `map()` and `filter()`
- Saving data with `localStorage`

The full step-by-step tutorial is in [`../INSTRUCTIONS.md`](../INSTRUCTIONS.md).
