import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Button } from "../../components/ui/Button";

describe("button", () => {
  it("render children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("should be disabled when loading", () => {
    render(<Button isLoading>Test</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
