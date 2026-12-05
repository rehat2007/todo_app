import { useState } from "react";

// onAdd is a prop: a function that App gives to this component.
// When the user submits the form, we call onAdd with the task text.
function TodoForm({ onAdd }) {
  // text holds whatever the user has typed so far.
  const [text, setText] = useState("");

  function handleSubmit(event) {
    // Stop the browser from reloading the whole page.
    event.preventDefault();

    // trim() removes spaces from the beginning and end.
    const trimmed = text.trim();

    // If the user typed only spaces, do nothing.
    if (!trimmed) return;

    // Tell App that a new task was added.
    onAdd(trimmed);

    // Clear the input so the user can type the next task.
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        // A controlled input gets its value from React state.
        value={text}
        // Every keystroke updates the text state.
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs to be done?"
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
