import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { listTasks, createTask, updateTask, removeTask } from "./api.js";
import { getAuth } from "./auth.js";
import { formatDate, isOverdue } from "./utils.js";

const emptyForm = { title: "", description: "", dueDate: "", priority: "Medium", status: "pending" };

export default function Tasks() {
  const auth = getAuth();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    if (!auth) return;
    listTasks(auth.token).then((data) => setTasks(Array.isArray(data) ? data : []));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = editId
      ? updateTask(auth.token, editId, form)
      : createTask(auth.token, form);
    action.then((data) => {
      if (data.error) setError(data.error);
      else {
        setForm(emptyForm);
        setEditId(null);
        setError("");
        load();
      }
    });
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : "",
      priority: task.priority,
      status: task.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleToggle = (task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    updateTask(auth.token, task._id, { status: newStatus }).then((data) => {
      if (data.error) setError(data.error);
      else load();
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this task?")) return;
    removeTask(auth.token, id).then((data) => {
      if (data.error) setError(data.error);
      else load();
    });
  };

  if (!auth) {
    return (
      <div className="card center-card">
        <p>Please <Link to="/signin">sign in</Link> to see your tasks.</p>
      </div>
    );
  }

  const pending = tasks.filter((t) => t.status === "pending").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  return (
    <div>
      <h2>My tasks</h2>
      <div className="stats">
        <div className="stat"><span>{tasks.length}</span>Total</div>
        <div className="stat stat-pending"><span>{pending}</span>Pending</div>
        <div className="stat stat-done"><span>{completed}</span>Completed</div>
      </div>

      <div className="tasks-layout">
        <form onSubmit={handleSubmit} className="card form task-form">
          <h3>{editId ? "Edit task" : "New task"}</h3>
          <label>Title</label>
          <input name="title" placeholder="e.g. Finish project part 2" value={form.title} onChange={handleChange} />
          <label>Description</label>
          <textarea name="description" placeholder="Details (optional)" value={form.description} onChange={handleChange} />
          <label>Due date</label>
          <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
          <div className="row">
            <div className="grow">
              <label>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="grow">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          {error && <p className="error">{error}</p>}
          <div className="row">
            <button type="submit" className="btn btn-primary">{editId ? "Update task" : "Add task"}</button>
            {editId && <button type="button" className="btn btn-light" onClick={handleCancel}>Cancel</button>}
          </div>
        </form>

        <ul className="task-list">
          {tasks.length === 0 && <li className="card muted">No tasks yet. Add your first task!</li>}
          {tasks.map((task) => (
            <li key={task._id} className={`card task ${task.status === "completed" ? "task-done" : ""}`}>
              <div className="task-top">
                <b className="task-title">{task.title}</b>
                <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
              </div>
              {task.description && <p className="muted">{task.description}</p>}
              <div className="task-meta">
                <span className={isOverdue(task) ? "due overdue" : "due"}>
                  📅 {formatDate(task.dueDate)} {isOverdue(task) && "(overdue)"}
                </span>
                <span className={`status status-${task.status}`}>{task.status}</span>
              </div>
              <div className="row">
                <button className="btn btn-small btn-success" onClick={() => handleToggle(task)}>
                  {task.status === "completed" ? "Mark pending" : "Mark completed"}
                </button>
                <button className="btn btn-small btn-light" onClick={() => handleEdit(task)}>Edit</button>
                <button className="btn btn-small btn-danger" onClick={() => handleDelete(task._id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
