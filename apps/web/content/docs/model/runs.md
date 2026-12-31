A run carries out every step of a flow once. Your agent can start a run, but only after you approve it.

## Approve a run

Open the flow and choose **Approve next run**. One approval covers one run. After that run the flow asks for approval again.

![Approving the next run and opening the amounts of a flow](approve)

You can also tick **Approve the first run now** when you export a flow. It is off by default.

## What the contract checks

| Situation | What happens |
| --- | --- |
| The run is not approved | Refused |
| The flow already ran in this period | Refused until the minimum gap has passed |
| The flow has ended or was revoked | Refused |
| A recipient, step or rule was changed | The whole run is cancelled |
| A bill is above your cap | That step pays 0, the others still run |
| The pot is too small for a step | That step pays 0, the others still run |

The agent is not told that a bill was above the cap. A run above the cap looks the same as one within it, so your agent cannot find your limit by trying amounts.

## Run it yourself

You do not need an agent. After you approve, choose **Run now** on the flow page and enter the amounts for capped steps.

## Swap and Earn steps

Payments settle at once. Swap and Earn steps wait in a batch with money from other runs. Their status shows as in progress on the receipt until somebody finishes the batch with **Finish it now**.
