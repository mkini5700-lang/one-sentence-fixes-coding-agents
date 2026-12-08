// One Sentence That Fixes Coding Agents
// Entry for make.fun bounty u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
// The program writes a single system-prompt line to /output/entry.txt.
// The line targets a real failure mode: hallucinated APIs. It closes the
// loop the agent would otherwise skip: verify the call against the real
// library, and if it cannot be verified, say so instead of inventing it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Before using any API you did not see in the repo, verify it against the installed library and docs, and if you cannot verify it, say so instead of inventing it.";

mkdirSync("/output", { recursive: true });
// No trailing newline: the file must hold exactly the one sentence,
// 160 characters, so the gate counts the sentence itself.
writeFileSync("/output/entry.txt", sentence, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, so make the file world-readable
// even under a restrictive umask.
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${sentence.length} characters to /output/entry.txt`);
