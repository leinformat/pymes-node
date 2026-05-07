import express from "express";
import cors from "cors";
import morgan from "morgan";
import fileRoutes from "./routes/file.routes.js";
import * as Storage from "./services/storage/storage.service.js";

export function createServer() {
  const app = express();

  app.use(morgan("dev"));
  app.use(cors());
  app.use(express.json());

  const dependencies = {
    Storage,
  };

  app.get("/api/v1", (req, res) => {
    res.status(200).json({
      success: true,
      message: "🚀 HTTPS server is running correctly!",
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api/v1/files", fileRoutes(dependencies));

  return app;
}