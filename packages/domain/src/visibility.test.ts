import { describe, expect, it } from "vitest";
import { accessFor, accessToPaid, accessToRequested, VIEWERS } from "./visibility";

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
    const salary = { kind: "pay", rule: "fixed" } as const;
    expect(accessToRequested("public", salary)).toBe("hidden");
    expect(accessToRequested("agent", salary)).toBe("hidden");
    expect(accessToRequested("accountant", salary)).toBe("visible");
  });

  it("shows the agent the bill it typed but not what was paid", () => {
    const bill = { kind: "pay", rule: "capped" } as const;
    expect(accessToRequested("agent", bill)).toBe("visible");
    expect(accessToPaid("agent", bill)).toBe("hidden");
  });

  it("admits that bridge amounts are public", () => {
    const bridge = { kind: "bridge", rule: "fixed" } as const;
    expect(accessToRequested("public", bridge)).toBe("visible");
    expect(accessToPaid("public", bridge)).toBe("visible");
  });
});
