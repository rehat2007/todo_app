import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

// This is the name of the key we use in localStorage.
const STORAGE_KEY = "my-todos";

function App() {
  // We pass a FUNCTION to useState (a "lazy initializer").
  // It runs only once, when the app first starts.
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      // localStorage stores strings, so we turn the string back into an array.
      return saved ? JSON.parse(saved) : [];
    } catch {
      // If the saved data is broken, start with an empty list.
      return [];
    }
  });

  // useEffect runs after the first render and again whenever todos changes.
  // That means every change is saved automatically.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text,
      done: false,
    };

    // Add the new task at the top by creating a new array.
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  function toggleTodo(id) {
    // map() creates a NEW array.
    // Only the matching task is copied with done flipped.
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id) {
    // filter() creates a NEW array without the matching task.
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function editTodo(id, newText) {
    // Copy only the matching task and replace its text.
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo,
      ),
    );
  }

  // This is a value we calculate from the todos array.
  // It updates automatically whenever todos changes.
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
