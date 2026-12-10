import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppShell } from "../../src/AppShell";

describe("SHELL-001 app shell renders", () => {
  it("shows the product name", () => {
    render(<AppShell />);
    expect(screen.getByTestId("app-shell")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "CommitteeApp" })).toBeInTheDocument();
  });
});
