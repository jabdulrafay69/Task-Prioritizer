import TaskItem from "./TaskItem";

const FILTERS = ["All", "High", "Medium", "Low", "Completed"];
const ARRANGEMENTS = [
  { key: "priority", label: "Priority" },
  { key: "deadline", label: "Deadline" },
  { key: "smart", label: "Smart" },
];

function TaskList({
  tasks,
  search,
  onSearchChange,
  filter,
  onFilterChange,
  arrangement,
  onArrangementChange,
  onToggleComplete,
  onDelete,
  onEdit,
}) {
  return (
    <section className="task-list">
      <div className="task-list__controls">
        <input
          className="task-list__search"
          type="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />

        <div className="task-list__filters" role="tablist" aria-label="Filter tasks">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`chip ${filter === f ? "chip--active" : ""}`}
              onClick={() => onFilterChange(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="task-list__arrange" aria-label="Auto arrange by">
          <span className="task-list__arrange-label">Arrange by</span>
          {ARRANGEMENTS.map((a) => (
            <button
              key={a.key}
              className={`arrange-btn ${arrangement === a.key ? "arrange-btn--active" : ""}`}
              onClick={() => onArrangementChange(a.key)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="task-list__empty">
          <p>Nothing here. Add a task above, or clear your search and filters.</p>
        </div>
      ) : (
        <ol className="task-list__items">
          {tasks.map((task, index) => (
            <TaskItem
              key={task.id}
              rank={index + 1}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </ol>
      )}
    </section>
  );
}

export default TaskList;
