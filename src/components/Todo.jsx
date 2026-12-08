export function Todo({ todo, date, index, deleteTodo }) {
  return (
    <>
      {todo}
      {date}
      <button
        onClick={() => {
          deleteTodo(index);
        }}
      >Delete</button>
    </>
  );
}