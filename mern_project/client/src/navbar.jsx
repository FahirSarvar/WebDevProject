import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { signout } from "./api.js";
import { getAuth, clearAuth } from "./auth.js";

// NavLink adds the "active" class to the link of the page the user is on
export default function Navbar() {
  const navigate = useNavigate();
  useLocation(); // makes the menu refresh when the page changes
  const auth = getAuth();

  const handleSignout = () => {
    signout();
    clearAuth();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <img src="/logo.png" alt="WebStars logo" />
        <span>WebStars</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        {auth && <NavLink to="/tasks">My Tasks</NavLink>}
        {!auth && (
          <>
            <NavLink to="/signup">Sign up</NavLink>
            <NavLink to="/signin">Sign in</NavLink>
          </>
        )}
        {auth && (
          <>
            <NavLink to="/profile">My Profile</NavLink>
            <span className="hello">Hi, {auth.user.name}</span>
            <button className="btn btn-light" onClick={handleSignout}>Sign out</button>
          </>
        )}
      </nav>
    </header>
  );
}
