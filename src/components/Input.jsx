import { useState, useRef } from 'react';
import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import './Input.css';

export function Input({ todos, setTodos }) {
  dayjs.extend(advancedFormat);

  const inputRef = useRef(null);
  const [date, setDate] = useState(() => dayjs().format('dddd, Do MMMM YYYY'));
  const [dueDate, setDueDate] = useState(() => dayjs().format('YYYY-MM-DD'));

  const handleAddTodo = () => {
    if (inputRef.current.value.trim() === '') {
      alert('Please enter a todo.');
      inputRef.current.value = '';
      return;
    } else if (todos.some(todo => todo.todo === inputRef.current.value.trim() && todo.date === date)) {
      alert('This todo already exists.');
      inputRef.current.value = '';
      return;
    }

    setTodos(
      [...todos, {
        todo: inputRef.current.value,
        date,
        dueDate,
        isCompleted: false,
        id: crypto.randomUUID()
      }]
    );

    inputRef.current.value = '';
  };

  return (
    <div className="input-container">
      <input 
        ref={inputRef}
        placeholder="Enter your todo..."
        className="todo-input"
        onKeyDown={e => {
          if (e.key === 'Enter') {
            handleAddTodo();
          }
        }}
      />
      <input
        type="date"
        value={dueDate}
        min={dayjs().format('YYYY-MM-DD')}
        max={dayjs().add(1, 'year').format('YYYY-MM-DD')}
        onChange={e => {
          setDueDate(e.target.value);
          setDate(dayjs(e.target.value).format('dddd, Do MMMM YYYY'));
        }}
        className="date-input"
      />
      <button
        onClick={handleAddTodo}
        className="add-todo-button"
      >Create Todo</button>
    </div>
  );
}