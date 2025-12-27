import { randomUUID } from "crypto";

export function createXRay(runName) {
  const run = {
    id: randomUUID(),
    name: runName,
    startedAt: new Date().toISOString(),
    steps: [],
  };

  // Methods to log steps and finish the run
  return {
    step(stepName, { input, output, ...args } = {}) {
      run.steps.push({
        step: stepName,
        input,
        output,
        timestamp: new Date().toISOString(),
      });
      for (const [key, value] of Object.entries(args)) {
        run.steps[run.steps.length - 1][key] = value;
      }
    },

    finish() {
      run.finishedAt = new Date().toISOString();
      return run;
    },
  };
}
