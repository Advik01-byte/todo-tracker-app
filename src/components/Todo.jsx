import './Todo.css';

export function Todo({ todo, date, index, deleteTodo, isCompleted, todos, setTodos }) {
  const handleToggle = () => {
    setTodos(todos.map((item, i) =>
      i === index ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  };


  const handleDelete = () => {
    deleteTodo(index);
  };

  return (
    <div className={`todo ${isCompleted ? 'todo-completed' : ''}`}>
      <button
        className="todo-toggle"
        onClick={handleToggle}
        aria-label={isCompleted ? `Mark ${todo} as incomplete` : `Mark ${todo} as complete`}
        aria-pressed={isCompleted}
      >
        <span className="todo-check" aria-hidden="true">{isCompleted ? '✓' : ''}</span>
        <span className="todo-details">
          <span className={`todo-text ${isCompleted ? 'completed' : ''}`}>{todo}</span>
          <span className="todo-date">{date}</span>
        </span>
      </button>
      <button onClick={handleDelete} className="delete-todo-button">
        Delete
      </button>
    </div>
  );
}
