import { useState } from "react";
import "./App.css";

function App() {
  // todos is the current list of tasks.
  // setTodos is the function we call to update that list.
  // The starting value is an empty array: [].
  const [todos, setTodos] = useState([]);

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      {/* Temporary: prove that the state exists. */}
      <p>You have {todos.length} task(s).</p>
    </main>
  );
}

export default App;
