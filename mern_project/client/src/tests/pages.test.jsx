import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../home.jsx";
import Tasks from "../tasks.jsx";
import Profile from "../profile.jsx";

const renderPage = (page) => render(<MemoryRouter>{page}</MemoryRouter>);

describe("Home page", () => {
  it("shows the site name, logo and Get started button", () => {
    renderPage(<Home />);
    expect(screen.getByRole("heading", { name: /WebStars Task Management System/i })).toBeInTheDocument();
    expect(screen.getByAltText("WebStars logo")).toBeInTheDocument();
    expect(screen.getByText("Get started")).toBeInTheDocument();
  });
});

describe("Pages that need sign in", () => {
  it("Tasks page asks the user to sign in", () => {
    renderPage(<Tasks />);
    expect(screen.getByText(/to see your tasks/i)).toBeInTheDocument();
  });

  it("Profile page asks the user to sign in", () => {
    renderPage(<Profile />);
    expect(screen.getByText(/to see your profile/i)).toBeInTheDocument();
  });
});
