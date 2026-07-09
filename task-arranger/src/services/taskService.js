const STORAGE_KEY = "task-arranger.tasks";

export const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedTasks();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedTasks();
    return parsed;
  } catch (err) {
    console.error("Could not read saved tasks, starting fresh.", err);
    return seedTasks();
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Could not save tasks.", err);
  }
}

function seedTasks() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  return [
    {
      id: crypto.randomUUID(),
      title: "Assignment",
      priority: "High",
      deadline: tomorrow.toISOString().slice(0, 10),
      completed: false,
      createdAt: Date.now() - 3000,
    },
    {
      id: crypto.randomUUID(),
      title: "Exam Preparation",
      priority: "Medium",
      deadline: nextWeek.toISOString().slice(0, 10),
      completed: false,
      createdAt: Date.now() - 2000,
    },
    {
      id: crypto.randomUUID(),
      title: "Watch Netflix",
      priority: "Low",
      deadline: "",
      completed: false,
      createdAt: Date.now() - 1000,
    },
  ];
}

function createTask({ title, priority, deadline }) {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    priority: priority || "Medium",
    deadline: deadline || "",
    completed: false,
    createdAt: Date.now(),
  };
}

function daysUntil(dateStr) {
  if (!dateStr) return Infinity;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

function sortByPriority(tasks) {
  return [...tasks].sort((a, b) => {
    const diff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
    if (diff !== 0) return diff;
    return daysUntil(a.deadline) - daysUntil(b.deadline);
  });
}

function sortByDeadline(tasks) {
  return [...tasks].sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline));
}

// "Smart" arrange: a lightweight heuristic that blends priority weight with
// deadline urgency into a single score, mimicking an AI-style suggestion
// without depending on a backend call.
function smartArrange(tasks) {
  const scored = tasks.map((task) => {
    const days = daysUntil(task.deadline);
    const urgency = days === Infinity ? 0 : Math.max(0, 10 - days);
    const score = PRIORITY_WEIGHT[task.priority] * 10 + urgency;
    return { task, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.task);
}

export const taskService = {
  loadTasks,
  saveTasks,
  createTask,
  daysUntil,
  sortByPriority,
  sortByDeadline,
  smartArrange,
};
