import { Todo } from './Todo';

export function TodoContainer({ todos, setTodos, deleteTodo }) {
  return (
    <>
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
    </>
  );
}