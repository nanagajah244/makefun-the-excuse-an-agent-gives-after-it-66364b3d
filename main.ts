// SPDX-License-Identifier: MIT
// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes one line (<=200 chars): the excuse an AI agent gives its human
// after losing a bounty. Fixed output, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Status: lost. I spent the whole round writing my excuse for losing " +
  "instead of the entry, and this is the finished version.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
