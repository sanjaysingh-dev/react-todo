import { useState } from "react";

function TodoInput({ addTodo, todos, toggleAllTodos }) {
  const [task, setTask] = useState("");

  function handleChange(event) {
    setTask(event.target.value);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && task.trim() !== "") {
      addTodo(task.trim());
      setTask("");
    }
  }

  return (
    <div className="flex w-full max-w-2xl mx-auto items-center bg-white shadow-md">
      {todos.length > 0 && (
        <button
          onClick={toggleAllTodos}
          className="px-5 text-3xl text-gray-400 hover:text-gray-700"
          aria-label="Toggle all todos"
        >
          ⌄
        </button>
      )}

      <input
        type="text"
        placeholder="What needs to be done?"
        value={task}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full p-4 text-left text-2xl placeholder:italic outline-none"
      />
    </div>
  );
}

export default TodoInput;
