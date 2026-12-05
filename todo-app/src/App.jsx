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
    </main>
  );
}

export default App;
