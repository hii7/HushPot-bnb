**Simulate** tests your draft against the real contract before you publish. Nothing is published and no money moves.

![A dry run with the transaction preview, warnings and guardrails](simulate)

## What you see

- **Transaction preview**: each step with its wallet and amount, and what is left in the pot when every step reaches its limit.
- **Warnings**: for example a pot that does not cover one full run, or an agent wallet without test BNB.
- **Result**: whether the contract accepts the flow, and the network fee you can expect.
- **Guardrails**: the rules that will always apply to this flow.

A dry run encrypts your amounts, which can take about 20 seconds. When you export the same draft afterwards, that part is already done.

## Play on canvas

**Play on canvas** walks through one run on the canvas, step by step. It is a rehearsal on your screen and does not contact the contract.
