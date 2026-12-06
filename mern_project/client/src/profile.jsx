import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { readUser, updateUser, removeUser } from "./api.js";
import { getAuth, setAuth, clearAuth } from "./auth.js";
import { formatDate } from "./utils.js";

export default function Profile() {
  const auth = getAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!auth) return;
    readUser(auth.token, auth.user._id).then((data) => {
      if (data.error) setError(data.error);
      else {
        setUser(data);
        setValues({ name: data.name, email: data.email, password: "" });
      }
    });
  }, []);

  if (!auth) {
    return (
      <div className="card center-card">
        <p>Please <Link to="/signin">sign in</Link> to see your profile.</p>
      </div>
    );
  }

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const changes = { name: values.name, email: values.email };
    if (values.password) changes.password = values.password; // only change password if typed
    updateUser(auth.token, auth.user._id, changes).then((data) => {
      if (data.error) setError(data.error);
      else {
        setUser(data);
        setAuth({ ...auth, user: { _id: data._id, name: data.name, email: data.email } });
        navigate("/profile", { replace: true, state: { updated: Date.now() } }); // refresh navbar name
        setValues({ ...values, password: "" });
        setEditing(false);
        setError("");
        setMessage("Profile updated!");
      }
    });
  };

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete your account?")) return;
    removeUser(auth.token, auth.user._id).then((data) => {
      if (data.error) setError(data.error);
      else {
        clearAuth();
        navigate("/");
      }
    });
  };

  return (
    <div className="card profile">
      <div className="avatar">{auth.user.name.charAt(0).toUpperCase()}</div>
      <h2>My Profile</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {user && !editing && (
        <>
          <dl className="profile-info">
            <dt>Name</dt>
            <dd>{user.name}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
            <dt>Member since</dt>
            <dd>{formatDate(user.created)}</dd>
          </dl>
          <div className="row">
            <button className="btn btn-primary" onClick={() => { setEditing(true); setMessage(""); }}>
              Edit profile
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>Delete account</button>
          </div>
        </>
      )}

      {editing && (
        <form onSubmit={handleSubmit} className="form">
          <label>Name</label>
          <input name="name" value={values.name} onChange={handleChange} />
          <label>Email</label>
          <input name="email" value={values.email} onChange={handleChange} />
          <label>New password (leave empty to keep current)</label>
          <input name="password" type="password" value={values.password} onChange={handleChange} />
          <div className="row">
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn btn-light" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
