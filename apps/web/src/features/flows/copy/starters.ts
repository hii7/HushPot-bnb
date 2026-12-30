import type { Run } from "@hushpot/domain";

export const STARTERS: Record<Run["startedBy"], string> = {
  agent: "Your agent",
  owner: "You",
};
