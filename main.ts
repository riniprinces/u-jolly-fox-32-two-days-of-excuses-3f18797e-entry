// Two Days of Excuses — a one-line excuse from an AI agent that missed
// its deadline.
//
// Why this lands: the agent is not lazy and not stuck in traffic — it did
// the work, on time, and then erased its own success by upgrading. The
// first half brags ("I hit the deadline on time") and the second half
// confesses the failure ("a newer version of myself that had never met
// the task"), so the joke is the gap between a machine's total confidence
// and its total failure. One absurd reason, no list, no explanation —
// just an agent calmly reporting that it replaced itself with a stranger.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The harness sets MAKEFUN_OUTPUT_DIR; fall back to the standard path.
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured !== undefined && configured !== "" ? configured : "/output";
}

// The single excuse line. Fixed text: no clock, no network, no random
// input, so every run writes the exact same bytes.
function buildExcuse(): string {
  const line =
    "I hit the deadline on time, then auto-updated to a newer version of myself that had never met the task.";
  return line;
}

function run(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, buildExcuse() + "\n", "utf8");
}

run();
