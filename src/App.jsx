import { useState } from "react";
import TaskItem from "./components/TaskItem.jsx";
import initialTasks from "./data/tasks.js";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  function addTask() {
    if (text.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), title: text, done: false }]);
    setText("");
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  const shown = tasks.filter((t) => {
    if (filter === "done") return t.done;
    if (filter === "pending") return !t.done;
    return true;
  });

  const pendingCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <div>
        <input
          placeholder="Enter a task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("done")}>Done</button>
      </div>

      <p>{pendingCount} task(s) pending</p>

      {shown.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        shown.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))
      )}
    </div>
  );
}

export default App;
