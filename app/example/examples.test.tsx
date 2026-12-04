import { render, screen } from "@testing-library/react";
import RootLayout from "./layout";
import Page from "./page";
import { Providers } from "./providers";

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

// Mock the global fetch function
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        { id: "1", name: "Author One", email: "authorone@example.com" },
        { id: "2", name: "Author Two", email: "authortwo@example.com" }
      ])
  })
) as jest.Mock;

describe("Providers component", () => {
  it("should render children wrapped in ThemeProvider", () => {
    const ChildComponent = () => <div>Child Component</div>;

    const { getByText } = render(
      <Providers>
        <ChildComponent />
      </Providers>
    );

    expect(getByText("Child Component")).toBeInTheDocument();
  });
});

describe("RootLayout component", () => {
  it("renders Header and children components", () => {
    render(
      <RootLayout>
        <div>RootLayout Child Component</div>
      </RootLayout>
    );

    expect(screen.getByTestId("header")).toBeInTheDocument();

    expect(screen.getByText("RootLayout Child Component")).toBeInTheDocument();
  });
});

describe("Page component", () => {
  it("renders the data fetched", async () => {
    render(
      <RootLayout>
        <Page />
      </RootLayout>
    );

    // Wait for the data to be fetched and rendered
    const authorOne = await screen.findByText(
      "Author One - authorone@example.com"
    );
    expect(authorOne).toBeInTheDocument();

    const authorTwo = await screen.findByText(
      "Author Two - authortwo@example.com"
    );
    expect(authorTwo).toBeInTheDocument();
  });
});
