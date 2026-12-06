import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../navbar.jsx";
import { setAuth } from "../auth.js";

const renderNavbar = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Navbar />
    </MemoryRouter>
  );

describe("Navbar", () => {
  it("shows Sign up and Sign in when the user is signed out", () => {
    renderNavbar();
    expect(screen.getByText("Sign up")).toBeInTheDocument();
    expect(screen.getByText("Sign in")).toBeInTheDocument();
    expect(screen.queryByText("My Profile")).not.toBeInTheDocument();
  });

  it("shows My Tasks, My Profile and Sign out when the user is signed in", () => {
    setAuth({ token: "abc", user: { _id: "1", name: "Fahir", email: "f@test.com" } });
    renderNavbar();
    expect(screen.getByText("My Tasks")).toBeInTheDocument();
    expect(screen.getByText("My Profile")).toBeInTheDocument();
    expect(screen.getByText("Sign out")).toBeInTheDocument();
    expect(screen.getByText("Hi, Fahir")).toBeInTheDocument();
  });

  it("highlights the link of the current page", () => {
    renderNavbar("/signin");
    expect(screen.getByText("Sign in")).toHaveClass("active");
    expect(screen.getByText("Home")).not.toHaveClass("active");
  });
});
