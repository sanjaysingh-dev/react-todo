import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";
import { useState, useEffect, useRef } from "react";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState("all");

  const previousCompletionRef = useRef(null);

  function toggleAllTodos() {
    // Restore previous completion states
    if (previousCompletionRef.current !== null) {
      const previousStates = previousCompletionRef.current;

      setTodos((prevTodos) =>
        prevTodos.map((todo) => ({
          ...todo,
          completed: previousStates[todo.id] ?? todo.completed,
        })),
      );

      previousCompletionRef.current = null;
    } else {
      // Save the current completion states
      previousCompletionRef.current = Object.fromEntries(
        todos.map((todo) => [todo.id, todo.completed]),
      );

      // Mark everything completed
      setTodos((prevTodos) =>
        prevTodos.map((todo) => ({
          ...todo,
          completed: true,
        })),
      );
    }
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  function addTodo(task) {
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  // Toggle Todo
  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  // Delete Todo
  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  // Update Todo
  function updateTodo(id, newText) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo,
      ),
    );
  }

  // Active Todo Count
  const activeCount = todos.filter((todo) => !todo.completed).length;

  // Filter Todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  // Clear Completed Todos
  function clearCompleted() {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  }

  return (
    <>
      <Header />

      <TodoInput
        addTodo={addTodo}
        todos={todos}
        toggleAllTodos={toggleAllTodos}
      />
      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        updateTodo={updateTodo}
      />

      <Footer
        todos={todos}
        activeCount={activeCount}
        filter={filter}
        setFilter={setFilter}
        clearCompleted={clearCompleted}
      />
    </>
  );
}

export default App;
