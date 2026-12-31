#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
export LOCAL_RPC_URL="${1:-http://127.0.0.1:8545}"
CHEATCODES=0x7109709ECfa91a80626fF3989D68f67F5b1DD12D
DEPLOYER=0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266

forge test --match-contract InstallZamaStack >&2
cast rpc anvil_setCode "$CHEATCODES" 0x00 --rpc-url "$LOCAL_RPC_URL" >&2
forge script script/LocalStack.s.sol:DeployLocalStack --rpc-url "$LOCAL_RPC_URL" --broadcast --unlocked --sender "$DEPLOYER" 2>&1 |
  tee /dev/stderr | sed -n 's/^ *DEPLOYMENT //p'
