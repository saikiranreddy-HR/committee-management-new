import { afterEach, describe, expect, it } from "vitest";
import { forbiddenPatterns } from "../guards/forbidden-patterns.js";
import { cleanup, makeRepo } from "./helpers.js";

let root = "";
afterEach(() => {
  if (root) cleanup(root);
});

describe("GUARD-FP money types", () => {
  it("rejects an INTEGER money column", () => {
    root = makeRepo({
      "supabase/migrations/0004_x.sql":
        "CREATE TABLE t (id uuid, amount_minor_units integer NOT NULL);",
    });
    const out = forbiddenPatterns(root);
    expect(out).toHaveLength(1);
    expect(out[0]?.message).toContain("BIGINT");
  });

  it("accepts a BIGINT money column", () => {
    root = makeRepo({
      "supabase/migrations/0004_x.sql":
        "CREATE TABLE t (id uuid, amount_minor_units bigint NOT NULL);",
    });
    expect(forbiddenPatterns(root)).toHaveLength(0);
  });

  it("rejects parseFloat on a money field", () => {
    root = makeRepo({
      "apps/web/src/a.ts": "export const x = parseFloat(row.amount_minor_units);",
    });
    expect(forbiddenPatterns(root)).toHaveLength(1);
  });
});

describe("GUARD-FP secrets", () => {
  it("rejects a VITE_ prefixed service role key", () => {
    root = makeRepo({ ".env.example": "VITE_SUPABASE_SERVICE_ROLE_KEY=abc" });
    expect(forbiddenPatterns(root)).toHaveLength(1);
  });

  it("accepts the anon key", () => {
    root = makeRepo({ ".env.example": "VITE_SUPABASE_ANON_KEY=abc" });
    expect(forbiddenPatterns(root)).toHaveLength(0);
  });

  it("rejects logging a password", () => {
    root = makeRepo({ "apps/web/src/a.ts": "console.error('password', pw);" });
    expect(forbiddenPatterns(root)).toHaveLength(1);
  });
});

describe("GUARD-FP financial write path", () => {
  it("rejects a direct transactions insert from the browser", () => {
    root = makeRepo({
      "apps/web/src/a.ts": "await supabase.from('transactions').insert(row);",
    });
    expect(forbiddenPatterns(root)).toHaveLength(1);
  });

  it("accepts an rpc call", () => {
    root = makeRepo({
      "apps/web/src/a.ts": "await supabase.rpc('rpc_submit_transaction', payload);",
    });
    expect(forbiddenPatterns(root)).toHaveLength(0);
  });
});

describe("GUARD-FP demo isolation", () => {
  it("rejects FROM projects without is_demo in a later migration", () => {
    root = makeRepo({
      "supabase/migrations/0012_views.sql":
        "CREATE VIEW v AS SELECT id FROM projects WHERE status = 'ACTIVE';",
    });
    expect(forbiddenPatterns(root)).toHaveLength(1);
  });

  it("accepts FROM projects with an is_demo filter", () => {
    root = makeRepo({
      "supabase/migrations/0012_views.sql":
        "CREATE VIEW v AS SELECT id FROM projects WHERE is_demo = false;",
    });
    expect(forbiddenPatterns(root)).toHaveLength(0);
  });

  it("allows identity migrations to reference projects freely", () => {
    root = makeRepo({
      "supabase/migrations/0002_identity_projects.sql":
        "CREATE VIEW v AS SELECT id FROM projects;",
    });
    expect(forbiddenPatterns(root)).toHaveLength(0);
  });
});
