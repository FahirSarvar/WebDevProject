// Due dates are saved as midnight UTC (e.g. "2026-12-05T00:00:00Z").
// Showing them in UTC stops the date from moving back one day in Toronto time.
export const formatDate = (date) => {
  if (!date) return "No due date";
  return new Date(date).toLocaleDateString("en-CA", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// true when a pending task's due date is before today
export const isOverdue = (task) => {
  if (!task.dueDate || task.status === "completed") return false;
  const today = new Date().toISOString().substring(0, 10);
  return task.dueDate.substring(0, 10) < today;
};
