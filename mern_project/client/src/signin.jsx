import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signin } from "./api.js";
import { setAuth } from "./auth.js";

export default function Signin() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    signin(values).then((data) => {
      if (data.error) setError(data.error);
      else {
        setAuth(data);
        navigate("/");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card form auth-card">
      <img src="/logo.png" alt="WebStars logo" className="auth-logo" />
      <h2>Sign in</h2>
      <label>Email</label>
      <input name="email" placeholder="Email" value={values.email} onChange={handleChange} />
      <label>Password</label>
      <input name="password" type="password" placeholder="Password" value={values.password} onChange={handleChange} />
      {error && <p className="error">{error}</p>}
      <button type="submit" className="btn btn-primary">Submit</button>
      <p className="muted small">Don't have an account? <Link to="/signup">Sign up</Link></p>
    </form>
  );
}
