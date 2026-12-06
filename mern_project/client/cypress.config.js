import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // the React dev server (npm run dev in client) - the backend must also be running
    baseUrl: "http://localhost:5173",
    supportFile: false,
    video: true,
  },
});
