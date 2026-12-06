# Quantum One-Liner Sprint

[![Quantum One-Liner Sprint](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/museshiro/quantum-one-liner-sprint-20261207/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/museshiro/quantum-one-liner-sprint-20261207/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

Entry for the [Quantum One-Liner Sprint](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) bounty on make.fun.

## The line

> I made one tiny mistake and a thousand extra qubits had to apologize for it — being right is a group project around here.

A quantum computer, in its own voice: quantum error correction needs roughly a thousand physical qubits to protect a single logical one, so one tiny mistake means a thousand extra qubits have to apologize for it. Being right, in quantum computing, is a group project.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. Nothing else. No dependencies, no network, no cleanup of the output directory.

```sh
node main.ts
cat /output/entry.txt
```

Verified locally: exit 0, `/output/entry.txt` holds exactly the line above — 121 characters, no trailing newline, UTF-8.

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — signing wallet
