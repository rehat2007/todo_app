import { useState } from "react";

// This component shows ONE task.
// It receives the task and the action functions through props.
function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  // Each item has its own editing state.
  const [isEditing, setIsEditing] = useState(false);

  // draft holds the text while the user is editing.
  const [draft, setDraft] = useState(todo.text);

  function startEditing() {
    // Start from the task's current text.
    setDraft(todo.text);
    setIsEditing(true);
  }

  function handleEditSubmit(event) {
    event.preventDefault();

    const trimmed = draft.trim();

    // Save only if the new text is not empty.
    if (trimmed) {
      onEdit(todo.id, trimmed);
    }

    setIsEditing(false);
  }

  // ---------- EDIT MODE ----------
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
          {/* type="button" stops this button from submitting the form. */}
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  // ---------- NORMAL MODE ----------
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
