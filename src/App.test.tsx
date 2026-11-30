import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

function renderApp() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>,
  );
}

describe("portfolio", () => {
  it("renders the professional identity and project section", () => {
    renderApp();
    expect(screen.getAllByText("Padigundla Ganesh").length).toBeGreaterThan(0);
    expect(
      screen.getByRole("heading", { name: "Featured projects" }),
    ).toBeInTheDocument();
  });

  it("marks unavailable LinkedIn and repository details explicitly", () => {
    renderApp();
    expect(screen.getByText(/LinkedIn: update required/i)).toBeInTheDocument();
    expect(screen.getByText("Repository link unavailable")).toBeInTheDocument();
  });

  it("shows the 404 route for unknown paths", () => {
    render(
      <MemoryRouter initialEntries={["/missing"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });

  it("toggles the theme", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(
      screen.getByRole("button", { name: /Switch to light theme/i }),
    );
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
