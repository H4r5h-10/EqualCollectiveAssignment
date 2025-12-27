import express from "express";
import cors from "cors";

import runsRouter from "./routes/runs.js";

const app = express();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());

// Routes
app.use("/api", runsRouter);

// Health Check Endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
