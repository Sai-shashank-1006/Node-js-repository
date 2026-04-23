import { useMemo, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Prepare GitHub repository", done: false },
    { id: 2, text: "Revise lab viva questions", done: true }
  ]);

  const addTodo = (task) => {
    setTodos((current) => [...current, { id: Date.now(), text: task, done: false }]);
  };

  const toggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const summary = useMemo(() => {
    const completed = todos.filter((todo) => todo.done).length;
    return `${completed} of ${todos.length} tasks completed`;
  }, [todos]);

  return (
    <main className="app-shell">
      <section className="panel">
        <p className="eyebrow">Experiment 14</p>
        <h1>React TODO Application</h1>
        <p>{summary}</p>
        <TodoForm addTodo={addTodo} />
        <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
      </section>
    </main>
  );
}
