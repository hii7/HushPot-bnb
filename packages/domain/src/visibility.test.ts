import { describe, expect, it } from "vitest";
import { accessFor, REQUESTED_FIELD, VIEWERS } from "./visibility";

describe("strategy visibility", () => {
  it("opens a waiting strategy only to the owner and the agent", () => {
    expect(VIEWERS.filter((viewer) => accessFor(viewer, "strategy") !== "hidden")).toEqual(["agent", "owner"]);
  });

  it("admits that a run shows its wallets", () => {
    expect(accessFor("public", "addresses")).toBe("visible");
  });
});

describe("step visibility", () => {
  it("keeps salaries from the public and the agent", () => {
    expect(accessFor("public", REQUESTED_FIELD.fixed)).toBe("hidden");
    expect(accessFor("agent", REQUESTED_FIELD.fixed)).toBe("hidden");
    expect(accessFor("accountant", REQUESTED_FIELD.fixed)).toBe("visible");
  });

  it("shows the agent the bill it typed but not what was paid", () => {
    expect(accessFor("agent", REQUESTED_FIELD.capped)).toBe("visible");
    expect(accessFor("agent", "unpaid-step")).toBe("hidden");
  });
});
