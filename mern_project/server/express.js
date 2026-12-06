import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";

const app = express();

// parsers and middleware first, routes after
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

// routes
app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", taskRoutes);

// after deploying, Express also serves the built React app (client/dist)
// so the frontend and the API live on the same URL
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.join(__dirname, "../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  // React Router pages like /tasks or /profile all use index.html
  app.get(/^\/(?!api|auth).*/, (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

// auth error handling for express-jwt
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    res.status(401).json({ error: err.name + ": " + err.message });
  } else if (err) {
    res.status(400).json({ error: err.name + ": " + err.message });
    console.log(err);
  }
});

export default app;
