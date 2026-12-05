import { useState } from "react";
import TodoForm from "./components/TodoForm";
import "./App.css";

function App() {
  // The full list of tasks lives here in App.
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    // Every task needs a unique id. React uses it as the list key.
    const newTodo = {
      id: crypto.randomUUID(),
      text: text,
      done: false,
    };

    // Create a NEW array with the new task first.
    // We use the updater function (prevTodos) so no update is lost.
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      {/* Pass addTodo down to the form as the onAdd prop. */}
      <TodoForm onAdd={addTodo} />

      {/* Temporary plain list, so we can see the data. Step 5 improves it. */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
