#!/bin/bash
set -euo pipefail
exec anvil --chain-id 56 --port 8556 --no-rate-limit \
  --fork-url "${BNB_ARCHIVE_RPC:-https://bsc-mainnet.public.blastapi.io}" \
  --fork-block-number "${BNB_FORK_BLOCK:-142489729}"
