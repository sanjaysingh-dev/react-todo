import { useState } from "react";

function TodoItem({ todo, toggleTodo, deleteTodo, updateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleDoubleClick() {
    setIsEditing(true);
  }

  function handleEditChange(event) {
    setEditText(event.target.value);
  }

  function handleEditKeyDown(event) {
    if (event.key === "Enter") {
      if (editText.trim() === "") {
        deleteTodo(todo.id);
      } else {
        updateTodo(todo.id, editText.trim());
      }

      setIsEditing(false);
    }

    if (event.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  }

  return (
    <li className="group flex items-center gap-4 border-b border-gray-200 px-5 py-4 hover:bg-gray-50 transition-colors">
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="appearance-none h-6 w-6 shrink-0 rounded-full border-2 border-gray-300 checked:border-green-500 checked:after:content-['✓'] checked:after:flex checked:after:items-center checked:after:justify-center cursor-pointer"
      />

      {/* Task text / Edit input */}
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={handleEditChange}
          onKeyDown={handleEditKeyDown}
          autoFocus
          className="flex-1 border-b border-gray-400 bg-transparent px-2 py-1 text-xl outline-none"
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          className={`flex-1 cursor-pointer break-words text-2xl transition-colors ${
            todo.completed ? "text-gray-300 line-through" : "text-gray-700"
          }`}
        >
          {todo.text}
        </span>
      )}

      {/* Delete button */}
      <button
        onClick={() => deleteTodo(todo.id)}
        className="invisible text-2xl text-gray-400 group-hover:visible"
      >
        ×
      </button>
    </li>
  );
}

export default TodoItem;
