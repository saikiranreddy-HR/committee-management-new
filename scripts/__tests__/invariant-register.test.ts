import { afterEach, describe, expect, it } from "vitest";
import { invariantRegister } from "../guards/invariant-register.js";
import { cleanup, makeRepo } from "./helpers.js";

let root = "";
afterEach(() => {
  if (root) cleanup(root);
});

function register(rows: string[]): string {
  return [
    "| ID | Name | Source | Test file |",
    "| :-- | :-- | :-- | :-- |",
    ...rows,
  ].join("\n");
}

describe("GUARD-IR", () => {
  it("is a no-op before the register exists", () => {
    root = makeRepo({ "README.md": "x" });
    expect(invariantRegister(root)).toHaveLength(0);
  });

  it("reports every missing invariant id", () => {
    root = makeRepo({
      "docs/invariants.md": register(["| INVARIANT-01 | a | b | docs/x |"]),
    });
    expect(
      invariantRegister(root).filter((x) => x.message.includes("missing")),
    ).toHaveLength(86);
  });

  it("rejects a duplicate row", () => {
    const rows = Array.from(
      { length: 87 },
      (_, i) => `| INVARIANT-${String(i + 1).padStart(2, "0")} | a | b | docs/x |`,
    );
    rows.push("| INVARIANT-01 | a | b | docs/x |");
    root = makeRepo({ "docs/invariants.md": register(rows) });
    expect(invariantRegister(root).some((x) => x.message.includes("duplicate"))).toBe(
      true,
    );
  });

  it("rejects a missing referenced test file", () => {
    const rows = Array.from(
      { length: 87 },
      (_, i) =>
        `| INVARIANT-${String(i + 1).padStart(2, "0")} | a | b | supabase/tests/invariants/X-${i}.sql |`,
    );
    root = makeRepo({ "docs/invariants.md": register(rows) });
    expect(
      invariantRegister(root).filter((x) => x.message.includes("missing test file")),
    ).toHaveLength(87);
  });
});
