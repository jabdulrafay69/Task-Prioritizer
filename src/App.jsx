import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { taskService } from "./services/taskService";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => taskService.loadTasks());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [arrangement, setArrangement] = useState("smart");

  useEffect(() => {
    taskService.saveTasks(tasks);
  }, [tasks]);

  function handleAdd({ title, priority, deadline }) {
    const task = taskService.createTask({ title, priority, deadline });
    setTasks((prev) => [...prev, task]);
  }

  function handleToggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleEdit(id, updates) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }

  const visibleTasks = useMemo(() => {
    let result = tasks;

    if (filter === "Completed") {
      result = result.filter((t) => t.completed);
    } else if (filter !== "All") {
      result = result.filter((t) => t.priority === filter);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q));
    }

    if (arrangement === "priority") {
      result = taskService.sortByPriority(result);
    } else if (arrangement === "deadline") {
      result = taskService.sortByDeadline(result);
    } else {
      result = taskService.smartArrange(result);
    }

    return result;
  }, [tasks, search, filter, arrangement]);

  const openCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <Navbar openCount={openCount} />
      <main className="app__main">
        <TaskForm onAdd={handleAdd} />
        <TaskList
          tasks={visibleTasks}
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
          arrangement={arrangement}
          onArrangementChange={setArrangement}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </main>
    </div>
  );
}

export default App;
