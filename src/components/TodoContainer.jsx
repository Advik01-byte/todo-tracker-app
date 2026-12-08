import { Todo } from './Todo';
// import './TodoContainer.css';

export function TodoContainer({ todos, deleteTodo }) {
  return (
    <div className="todo-container">
      {todos.map((todoItem, index) => {
        return (
          <Todo
            todo={todoItem.todo}
            date={todoItem.date}
            index={index}
            key={todoItem.id}
            deleteTodo={deleteTodo}
          />
        );
      })}
    </div>
  );
}