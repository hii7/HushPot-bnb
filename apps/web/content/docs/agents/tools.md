The MCP server of a flow has three tools. It holds no wallet key and cannot move money. A URL with a missing or wrong key opens nothing.

## preview

Shows the plan. It takes no input.

| Field | Meaning |
| --- | --- |
| `steps` | Each step with its kind, its locked recipient, and whether the agent enters the amount |
| `approvedForNextRun` | Whether the owner approved the next run |
| `nextPossibleRun`, `endsAt` | When the flow can run again, and when it ends |
| `canRunNow`, `blockedBecause` | Whether it can run now, and the reason if not |

Fixed amounts show as `private, set by the owner`.

## run

Checks the request and returns an unsigned transaction.

| Input | Meaning |
| --- | --- |
| `recipients` | The wallet the agent expects for each step, in order. It must match `preview` exactly |
| `amounts` | One amount as text for each step where `youEnterTheAmount` is true, for example `"60.00"` |

```json
{
  "recipients": [
    "0x1111111111111111111111111111111111111111",
    "0x2222222222222222222222222222222222222222"
  ],
  "amounts": [{ "step": 2, "amount": "60.00" }]
}
```

The agent passes the returned transaction to the signer without changing it.

## status

Lists the 5 latest runs, whether each step is finished or in progress, and a receipt link for the owner. Finished means processed. It does not say how much was paid.

## Answers when a run is refused

| Reason | What the agent is told |
| --- | --- |
| Not approved | The owner has to approve first, with a link to the flow |
| Too early | The date from which the flow can run again |
| Ended or revoked | The flow cannot run again |
| Wrong recipient | Nothing was prepared and no money moved |
| Missing amount | Which step needs an amount |
