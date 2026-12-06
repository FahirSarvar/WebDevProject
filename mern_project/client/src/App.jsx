import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./navbar.jsx";
import Home from "./home.jsx";
import Tasks from "./tasks.jsx";
import Signup from "./signup.jsx";
import Signin from "./signin.jsx";
import Profile from "./profile.jsx";

function NotFound() {
  return (
    <div className="card center-card">
      <h2>Page not found</h2>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} WebStars · COMP229 Web Application Development
      </footer>
    </BrowserRouter>
  );
}
