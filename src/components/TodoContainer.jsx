import { Todo } from './Todo';

export function TodoContainer({ todos, deleteTodo, setTodos }) {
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
            isCompleted={todoItem.isCompleted}
            todos={todos}
            setTodos={setTodos}
          />
        );
      })}
    </div>
  );
}