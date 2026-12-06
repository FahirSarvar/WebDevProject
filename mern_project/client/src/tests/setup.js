import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// reset the page and the saved login after every test
afterEach(() => {
  cleanup();
  sessionStorage.clear();
});
