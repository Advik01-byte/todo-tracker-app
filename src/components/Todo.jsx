import './Todo.css';

export function Todo({ todo, date, index, deleteTodo }) {
  return (
    <div className="todo">
      <p className="todo-text">{todo}</p>
      <p className="todo-date">{date}</p>
      <button
        onClick={() => {
          deleteTodo(index);
        }}
        className="delete-todo-button"
      >Delete</button>
    </div>
  );
}