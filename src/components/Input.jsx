import { useState, useRef } from 'react';
import dayjs from 'dayjs';

export function Input({ todos, setTodos }) {
  const inputRef = useRef(null);
  const today = dayjs().format('YYYY-MM-DD');
  const maxInputVal = dayjs().add(2, 'y').format('YYYY-MM-DD');
  const [date, setDate] = useState(today);

  return (
    <>
      <input 
        ref={inputRef}
      />
      <input
        type="date"
        min={today}
        max={maxInputVal}
        onChange={e => {
          setDate(e.target.value);
        }}
      />
      <button
        onClick={() => {
          setTodos(
            [...todos, {
              todo: inputRef.current.value,
              date,
              id: crypto.randomUUID()
            }]
          );
        }}
      >Create Todo</button>
    </>
  );
}