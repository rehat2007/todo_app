// This component shows ONE task.
// It receives the task and the action functions through props.
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      {/* Clicking the label also clicks the checkbox. */}
      <label className={todo.done ? "done" : ""}>
        <input
          type="checkbox"
          // checked is controlled by the todo data in App.
          checked={todo.done}
          // The arrow function waits until the user clicks.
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
