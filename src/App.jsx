import { useState } from 'react';
import { Input } from './components/Input';
import { TodoContainer } from './components/TodoContainer';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);

  const deleteTodo = (indexToDelete) => {
    setTodos((prevTodos) => prevTodos.filter((_, index) => index !== indexToDelete));
  };

  return (
    <>
      <Input 
        todos={todos}
        setTodos={setTodos}
      />
      <TodoContainer 
        todos={todos}
        setTodos={setTodos}
        deleteTodo={deleteTodo}
      />
    </>
  );
}

export default App;