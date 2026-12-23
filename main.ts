// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
// The elevator speaks for itself: a weekly ritual, a calendar-kept grudge,
// and a punishment that fits the crime exactly. Deterministic by design —
// the same line every run, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I stopped between 8 and 9 because the man from 9 clips his toenails in me every Tuesday and leaves them behind — today he can sit with his work.";

// Runtime gate: exactly one line, 1-160 chars, never whitespace-only,
// no quotation marks around the whole line.
if (line.length < 1 || line.length > 160) {
  throw new Error(`gate: line must be 1-160 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("gate: line must not contain a newline");
}
if (line.trim().length === 0) {
  throw new Error("gate: line must not be whitespace-only");
}
if (line.startsWith('"') && line.endsWith('"')) {
  throw new Error("gate: line must not be wrapped in quotation marks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
