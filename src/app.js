import express from "express";
import path from "path";
import apiRoutes from "#routes/api";
import webRoutes from "#routes/web";
export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  const root = process.cwd();
  app.use("/client", express.static(path.join(process.cwd(), "dist/client")));

  app.use(express.static(path.join(root, "dist")));
  app.use("/api", apiRoutes);
  app.use("/", webRoutes);

  return app;
}

export default createApp;
