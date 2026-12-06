import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "./api.js";

export default function Signup() {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(values).then((data) => {
      if (data.error) setError(data.error);
      else navigate("/signin");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card form auth-card">
      <img src="/logo.png" alt="WebStars logo" className="auth-logo" />
      <h2>Sign up</h2>
      <label>Name</label>
      <input name="name" placeholder="Name" value={values.name} onChange={handleChange} />
      <label>Email</label>
      <input name="email" placeholder="Email" value={values.email} onChange={handleChange} />
      <label>Password</label>
      <input name="password" type="password" placeholder="Password (min 6 characters)" value={values.password} onChange={handleChange} />
      {error && <p className="error">{error}</p>}
      <button type="submit" className="btn btn-primary">Submit</button>
      <p className="muted small">Already have an account? <Link to="/signin">Sign in</Link></p>
    </form>
  );
}
