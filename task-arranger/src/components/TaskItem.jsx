import { useState } from "react";
import { taskService } from "../services/taskService";

function formatDeadline(deadline) {
  if (!deadline) return "no date";
  const date = new Date(deadline);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function deadlineTone(deadline) {
  const days = taskService.daysUntil(deadline);
  if (days === Infinity) return "none";
  if (days < 0) return "overdue";
  if (days <= 1) return "soon";
  return "later";
}

function TaskItem({ task, rank, onToggleComplete, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);
  const [draftDeadline, setDraftDeadline] = useState(task.deadline);

  function commitEdit() {
    if (!draftTitle.trim()) {
      setDraftTitle(task.title);
      setIsEditing(false);
      return;
    }
    onEdit(task.id, {
      title: draftTitle.trim(),
      priority: draftPriority,
      deadline: draftDeadline,
    });
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setDraftDeadline(task.deadline);
    setIsEditing(false);
  }

  const tone = deadlineTone(task.deadline);

  return (
    <li
      className={`docket docket--${task.priority.toLowerCase()} ${
        task.completed ? "docket--done" : ""
      }`}
    >
      <span className="docket__rank" aria-hidden="true">
        {String(rank).padStart(2, "0")}
      </span>

      <button
        className="docket__stamp"
        onClick={() => onToggleComplete(task.id)}
        aria-pressed={task.completed}
        aria-label={task.completed ? "Mark as not complete" : "Mark as complete"}
        title={task.completed ? "Reopen" : "Mark complete"}
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="docket__body">
        {isEditing ? (
          <div className="docket__edit">
            <input
              className="docket__edit-title"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") commitEdit();
                if (e.key === "Escape") cancelEdit();
              }}
            />
            <div className="docket__edit-row">
              <select
                value={draftPriority}
                onChange={(e) => setDraftPriority(e.target.value)}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <input
                type="date"
                value={draftDeadline}
                onChange={(e) => setDraftDeadline(e.target.value)}
              />
              <button className="docket__save" onClick={commitEdit}>
                Save
              </button>
              <button className="docket__cancel" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="docket__title">{task.title}</p>
            <div className="docket__meta">
              <span className={`docket__priority docket__priority--${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
              <span className={`docket__deadline docket__deadline--${tone}`}>
                {formatDeadline(task.deadline)}
              </span>
            </div>
          </>
        )}
      </div>

      {!isEditing && (
        <div className="docket__actions">
          <button
            className="docket__action"
            onClick={() => setIsEditing(true)}
            aria-label="Edit task"
            title="Edit"
          >
            edit
          </button>
          <button
            className="docket__action docket__action--delete"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            title="Delete"
          >
            delete
          </button>
        </div>
      )}
    </li>
  );
}

export default TaskItem;
