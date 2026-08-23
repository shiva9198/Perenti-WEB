import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Discover from "./pages/Discover";

vi.mock("./services/api", () => ({
  createSlug: (value) => value,
  fetchMeetups: vi.fn(() => new Promise(() => {})),
  fetchMembers: vi.fn(() => new Promise(() => {})),
}));

describe("Discover Component", () => {
  it("renders loading state initially", () => {
    render(
      <BrowserRouter>
        <Discover />
      </BrowserRouter>,
    );
    expect(
      screen.getByRole("status", { name: /loading community/i }),
    ).toBeDefined();
  });
});
