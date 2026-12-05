import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  // App is the "brain": it owns the full list of tasks.
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text,
      done: false,
    };

    // Add the new task at the top by creating a new array.
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      <TodoForm onAdd={addTodo} />

      {/* App passes the data down. TodoList does the looping. */}
      <TodoList todos={todos} />
    </main>
  );
}

export default App;
