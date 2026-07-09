import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Give the task a name before adding it.");
      return;
    }
    onAdd({ title, priority, deadline });
    setTitle("");
    setPriority("Medium");
    setDeadline("");
    setError("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          className="task-form__input"
          type="text"
          placeholder="New entry, e.g. Finish the assignment"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          aria-label="Task name"
        />
        <select
          className="task-form__select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Priority"
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <input
          className="task-form__date"
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          aria-label="Deadline"
        />
        <button className="task-form__submit" type="submit">
          Add task
        </button>
      </div>
      {error && <p className="task-form__error">{error}</p>}
    </form>
  );
}

export default TaskForm;
