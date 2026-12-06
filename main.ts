import { mkdirSync, writeFileSync } from "node:fs";

// Quantum One-Liner Sprint — entry for
// https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// The line: a quantum computer blames its thousand-qubit support crew.
// One tiny mistake on its side, and a thousand physical qubits have to
// apologize for it — quantum error correction is a group project.
const LINE =
  "I made one tiny mistake and a thousand extra qubits had to apologize for it — being right is a group project around here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
