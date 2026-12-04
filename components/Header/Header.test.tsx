import { fireEvent, render } from "@testing-library/react";
import { ThemeProvider } from "next-themes";
import Header from "./Header";

window.matchMedia = jest.fn().mockImplementation((query) => {
  return {
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatchEvent: jest.fn()
  };
});

describe("Header component", () => {
  it("should toggle theme", async () => {
    const { getByTestId } = render(
      <ThemeProvider attribute="class">
        <Header />
      </ThemeProvider>
    );
    const button = getByTestId("toggle-theme");

    expect(button).toBeInTheDocument();

    fireEvent.click(button);

    expect(button).toHaveClass("bg-white");

    fireEvent.click(button);

    expect(button).toHaveClass("bg-black");
  });

  it('should render "Dualboot React Seed" as h1', () => {
    const { getByText } = render(<Header />);
    const heading = getByText("Dualboot React Seed");

    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe("H1");
  });
});
