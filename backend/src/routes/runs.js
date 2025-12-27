// backend/src/routes/runs.js
import express from "express";
import { runDemo1Pipeline } from "../pipelines/demo1.js";
import { runDemo2Pipeline } from "../pipelines/demo2.js";

const router = express.Router();

const runs = [];

// Endpoint to run demo pipelines
router.post("/run-demo", (req, res) => {
  if (runs.length > 0) {
    return res.json({
      message: "Demo pipelines have already been run.",
      run1: runs[0],
      run2: runs[1],
    });
  }
  const run1 = runDemo1Pipeline();
  runs.push(run1);
  const run2 = runDemo2Pipeline();
  runs.push(run2);
  res.json({ run1, run2 });
});

// Endpoint to get all runs
router.get("/runs", (req, res) => {
  res.json(runs);
});

// Endpoint to get a run by ID
router.get("/runs/:id", (req, res) => {
  res.json(runs.find((r) => r.id === req.params.id));
});

export default router;
