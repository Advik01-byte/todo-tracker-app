import { useState, useEffect } from 'react';
import { Input } from './components/Input';
import { TodoContainer } from './components/TodoContainer';

function App() {
  // Use a lazy initializer function so localStorage is only parsed once on mount
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // Save to localStorage whenever the `todos` state changes
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const deleteTodo = (indexToDelete) => {
    setTodos(prevTodos => prevTodos.filter((_, index) => index !== indexToDelete));
  };

  return (
    <>
      <Input todos={todos} setTodos={setTodos} />
      <TodoContainer todos={todos} setTodos={setTodos} deleteTodo={deleteTodo} />
    </>
  );
}

export default App;