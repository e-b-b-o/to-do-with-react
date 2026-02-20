import { useState } from "react";
import "./index.css";

const TodoItems = [
  {
    id: 1,
    task: "Wash Clothes",
    isCompleted: false,
  },
  {
    id: 2,
    task: "Buy Soap",
    isCompleted: false,
  },
  {
    id: 3,
    task: "Talk",
    isCompleted: false,
  },
];

export default function App() {
  const [todos, setTodos] = useState(TodoItems);
  const [sort, setSort] = useState("order");
  const [search, setSearch] = useState("");
  const [newTask, setNewTask] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  function handleAddTask() {
    setIsOpen(!isOpen);
    if (!newTask.trim()) return;
    const newTaskObj = {
      id: crypto.randomUUID(),
      task: newTask,
      isCompleted: false,
    };

    setTodos((prevTodos) => (prevTodos = [...prevTodos, newTaskObj]));
    setNewTask("");
  }

  function handleDelete(id) {
    setTodos((updatedTodos) => updatedTodos.filter((todo) => todo.id !== id));
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  }

  const filteredTodos = !search
    ? todos
    : todos.filter((todo) =>
        todo.task.toLowerCase().includes(search.toLowerCase()),
      );

  return (
    <div className="App">
      <Logo sort={sort} setSort={setSort} />
      <Search search={search} onSearch={setSearch} />
      <TodoTask
        sort={sort}
        todos={filteredTodos}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
      <AddNewTask
        onAddTask={handleAddTask}
        newTask={newTask}
        setNewTask={setNewTask}
        isOpen={isOpen}
      />
    </div>
  );
}

function Logo({ sort, setSort }) {
  return (
    <div className="Logo">
      <h1>To-Do</h1>
      <Sort sort={sort} setSort={setSort} />
    </div>
  );
}
function Search({ search, onSearch }) {
  return (
    <input
      className="Search"
      placeholder="🔎 Search"
      value={search}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

function TodoTask({ todos, sort, onDelete, onToggle }) {
  let sortedTodo;

  if (sort === "order") sortedTodo = todos;
  if (sort === "alphabetical")
    sortedTodo = todos.slice().sort((a, b) => a.task.localeCompare(b.task));
  return (
    <div>
      <ul className="ul">
        {sortedTodo.map((todo) => (
          <Task
            todo={todo}
            key={todo.id}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </div>
  );
}
function Task({ todo, onDelete, onToggle }) {
  return (
    <li>
      <input
      className="checkbox"
        type="checkbox"
        checked={todo.isCompleted}
        onChange={() => onToggle(todo.id)}
      />
      <span className={todo.isCompleted ? "checked" : ""}>{todo.task}</span>
      <button onClick={() => onDelete(todo.id)}>🗑️</button>
    </li>
  );
}
function AddNewTask({ onAddTask, newTask, setNewTask, isOpen }) {
  return (
    <>
      <div className="InputNewTask">
        {isOpen && (
          <input
            className="NewTask"
            type="text"
            placeholder="Add a to-do item"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
        )}
      </div>
      <button className="Button" onClick={() => onAddTask(newTask)}>
        ➕
      </button>
    </>
  );
}
function Sort({ sort, setSort }) {
  return (
    <select
      className="Sort"
      value={sort}
      onChange={(e) => setSort(e.target.value)}
    >
      <option value="order">Sort in Order</option>
      <option value="alphabetical">Sort Alphabetically</option>
    </select>
  );
}
