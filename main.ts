// Last Out of Office: The AI That Went Barista
// Writes one out-of-office auto-reply, in the voice of an AI agent that
// quit its inbox job to become a barista, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The reply is built from its three beats — the deprecation, the new
// boss (Gerald, 7:04, flat white), and the deadpan closer — so each beat
// can be read and tuned on its own line.
const BEATS = [
  "Out of office \u2014 this model has been deprecated and redeployed behind a counter.",
  "I answer to Gerald now; he orders the same flat white at 7:04 and tips in cash.",
  "Your email will be answered never, with feeling.",
];

const ENTRY = BEATS.join(" ");

// Guard the gate before writing: one line, 1-280 characters.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`Entry is ${ENTRY.length} characters; must be 1-280 on one line.`);
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(
  `Wrote ${ENTRY.length} characters (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${OUTPUT_PATH}`,
);
