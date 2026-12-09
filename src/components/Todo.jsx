import './Todo.css';

export function Todo({ todo, date, index, deleteTodo, isCompleted, todos, setTodos }) {
  const handleToggle = () => {
    const updatedTodos = todos.map((item, i) =>
      i === index ? { ...item, isCompleted: !item.isCompleted } : item
    );

    // Move completed items (true = 1) after incomplete items (false = 0)
    const sortedTodos = updatedTodos.sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted));

    setTodos(sortedTodos);
  };


  const handleDelete = (e) => {
    e.stopPropagation(); // Prevents triggering handleToggle on the parent div
    deleteTodo(index);
  };

  return (
    <div className="todo" onClick={handleToggle}>
      <p className={`todo-text ${isCompleted ? 'completed' : ''}`}>{todo}</p>
      <p className="todo-date">{date}</p>
      <button onClick={handleDelete} className="delete-todo-button">
        Delete
      </button>
    </div>
  );
}
