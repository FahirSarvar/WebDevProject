import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { listTasks } from "./api.js";
import { getAuth } from "./auth.js";
import { formatDate, isOverdue } from "./utils.js";

const features = [
  { icon: "📝", title: "Create tasks", text: "Add tasks with a title, description and due date." },
  { icon: "🔥", title: "Set priorities", text: "Mark tasks as Low, Medium or High priority." },
  { icon: "✅", title: "Track progress", text: "Switch tasks between pending and completed." },
  { icon: "🔒", title: "Private & secure", text: "Your tasks are linked to your own account." },
];

export default function Home() {
  const auth = getAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!auth) return;
    listTasks(auth.token).then((data) => setTasks(Array.isArray(data) ? data : []));
  }, []);

  const pending = tasks.filter((t) => t.status === "pending");
  const completed = tasks.length - pending.length;
  const upcoming = pending.slice(0, 5); // tasks already come sorted by due date

  return (
    <div>
      <section className="hero">
        <img src="/logo.png" alt="WebStars logo" className="hero-logo" />
        <h1>WebStars Task Management System</h1>
        <p>Organize your day, keep track of deadlines and never miss an important task again.</p>
        <p>Final Release – Built by Team WebStars for COMP229.</p>
        {!auth ? (
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-light">Get started</Link>
            <Link to="/signin" className="btn btn-outline">I already have an account</Link>
          </div>
        ) : (
          <div className="hero-buttons">
            <Link to="/tasks" className="btn btn-light">Go to my tasks</Link>
          </div>
        )}
      </section>

      {!auth && (
        <section className="features">
          {features.map((f) => (
            <div className="card feature" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </div>
          ))}
        </section>
      )}

      {auth && (
        <section>
          <h2>Welcome back, {auth.user.name}!</h2>
          <div className="stats">
            <div className="stat"><span>{tasks.length}</span>Total</div>
            <div className="stat stat-pending"><span>{pending.length}</span>Pending</div>
            <div className="stat stat-done"><span>{completed}</span>Completed</div>
          </div>

          <div className="card">
            <h3>Upcoming tasks</h3>
            {upcoming.length === 0 ? (
              <p className="muted">No pending tasks. <Link to="/tasks">Add a new task</Link></p>
            ) : (
              <ul className="upcoming">
                {upcoming.map((task) => (
                  <li key={task._id}>
                    <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
                    <b>{task.title}</b>
                    <span className={isOverdue(task) ? "due overdue" : "due"}>
                      {formatDate(task.dueDate)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
