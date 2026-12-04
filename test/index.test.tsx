import { render, screen } from "@testing-library/react";
import Home from "../pages/index";

describe("index home page test", () => {
  it("renders expected content", () => {
    render(<Home />);

    expect(
      screen.getByText("Welcome to the Dualboot React Seed project")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Check the repository for this project"
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Check the dualboot react cli" })
    ).toBeInTheDocument();

    expect(screen.getByText("Nextjs")).toBeInTheDocument();
    expect(screen.getByText("Redux Toolkit")).toBeInTheDocument();
    expect(screen.getByText("Redux Toolkit Query")).toBeInTheDocument();
    expect(screen.getByText("Tailwind CSS")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "docs" })).toHaveLength(4);

    expect(screen.getByText("Todos Page")).toBeInTheDocument();
    expect(
      screen.getByText("Example page using app directory")
    ).toBeInTheDocument();

    expect(screen.getByAltText("Dualboot Partners Logo")).toBeInTheDocument();
    expect(screen.getByAltText("Dualboot Partners Logo")).toHaveAttribute(
      "alt",
      "Dualboot Partners Logo"
    );
    expect(screen.getByAltText("Dualboot Partners Logo")).toHaveAttribute(
      "width",
      "197"
    );
    expect(screen.getByAltText("Dualboot Partners Logo")).toHaveAttribute(
      "height",
      "56"
    );
  });
});
