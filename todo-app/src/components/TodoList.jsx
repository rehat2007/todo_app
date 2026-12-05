import TodoItem from "./TodoItem";

// TodoList receives the whole todos array through props.
function TodoList({ todos }) {
  // If the list is empty, show a helpful message instead of an empty list.
  if (todos.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="todo-list">
      {/* map() turns each todo into a TodoItem component. */}
      {todos.map((todo) => (
        // The key must be unique and stable. The todo id is perfect.
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;
