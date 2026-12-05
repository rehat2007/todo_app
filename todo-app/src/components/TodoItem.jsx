// This component shows ONE task.
// It receives a single todo object through the todo prop.
function TodoItem({ todo }) {
  return (
    <li className="todo-item">
      {/* Add the "done" class only when the task is finished. */}
      <span className={todo.done ? "done" : ""}>{todo.text}</span>
    </li>
  );
}

export default TodoItem;
