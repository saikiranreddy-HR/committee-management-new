import { afterEach, describe, expect, it } from "vitest";
import { skippedTests } from "../guards/skipped-tests.js";
import { cleanup, makeRepo } from "./helpers.js";

let root = "";
afterEach(() => {
  if (root) cleanup(root);
});

describe("GUARD-ST", () => {
  it("rejects it.skip", () => {
    root = makeRepo({ "apps/web/tests/unit/a.test.ts": "it.skip('x', () => {});" });
    expect(skippedTests(root)).toHaveLength(1);
  });

  it("rejects describe.only", () => {
    root = makeRepo({ "apps/web/tests/unit/a.test.ts": "describe.only('x', () => {});" });
    expect(skippedTests(root)).toHaveLength(1);
  });

  it("rejects pgTAP skip()", () => {
    root = makeRepo({
      "supabase/tests/invariants/INVARIANT-01.sql": "SELECT skip('later', 1);",
    });
    expect(skippedTests(root)).toHaveLength(1);
  });

  it("accepts a normal test", () => {
    root = makeRepo({
      "apps/web/tests/unit/a.test.ts": "it('x', () => { expect(1).toBe(1); });",
    });
    expect(skippedTests(root)).toHaveLength(0);
  });

  it("ignores the word skip inside a comment", () => {
    root = makeRepo({
      "apps/web/tests/unit/a.test.ts": "// do not use it.skip here\nit('x', () => {});",
    });
    expect(skippedTests(root)).toHaveLength(0);
  });
});
