import dayjs from 'dayjs';
import { Todo } from './Todo';

function getTodoDate(todo) {
  if (todo.dueDate) {
    return dayjs(todo.dueDate);
  }

  const match = todo.date?.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})/);
  return match ? dayjs(`${match[1]} ${match[2]} ${match[3]}`, 'D MMMM YYYY') : null;
}

export function TodoContainer({ todos, deleteTodo, setTodos }) {
  const today = dayjs().startOf('day');
  const completedTodos = todos.filter(todo => todo.isCompleted);
  const dueTodos = todos.filter(todo => {
    if (todo.isCompleted) {
      return false;
    }

    const todoDate = getTodoDate(todo);
    return !todoDate || !todoDate.isValid() || !todoDate.startOf('day').isAfter(today);
  });
  const upcomingTodos = todos.filter(todo => {
    if (todo.isCompleted) {
      return false;
    }

    const todoDate = getTodoDate(todo);
    return todoDate && todoDate.isValid() && todoDate.startOf('day').isAfter(today);
  });

  const sections = [
    { title: 'Upcoming', todos: upcomingTodos, className: 'upcoming' },
    { title: 'Due', todos: dueTodos, className: 'due' },
    { title: 'Completed', todos: completedTodos, className: 'completed-section' }
  ];

  return (
    <div className="todo-container">
      {sections.map(section => {
        return (
          <section className={`todo-section ${section.className}`} key={section.title}>
            <div className="todo-section-heading">
              <h2>{section.title}</h2>
              <span className="todo-count">{section.todos.length}</span>
            </div>
            {section.todos.length === 0 ? (
              <p className="empty-state">No {section.title.toLowerCase()} todos</p>
            ) : (
              section.todos.map(todoItem => {
                const index = todos.findIndex(todo => todo.id === todoItem.id);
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
              })
            )}
          </section>
        );
      })}
    </div>
  );
}