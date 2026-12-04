import "@testing-library/jest-dom";
import "@testing-library/jest-dom/extend-expect";
import "whatwg-fetch";

import * as nextRouter from "next/router";
nextRouter.useRouter = jest.fn();

nextRouter.useRouter.mockImplementation(() => ({
  push: jest.fn(),
  pathname: "",
  asPath: "",
}));

jest.mock("next-auth/jwt", () => {
  return {
    getToken: jest.fn(),
  };
});

const intersectionObserverMock = () => ({
  observe: jest.fn(),
  disconnect: jest.fn(),
  unobserve: jest.fn(),
});

window.IntersectionObserver = jest
  .fn()
  .mockImplementation(intersectionObserverMock);
