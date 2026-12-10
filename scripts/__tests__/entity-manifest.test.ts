import { afterEach, describe, expect, it } from "vitest";
import { entityManifest } from "../guards/entity-manifest.js";
import { cleanup, makeRepo } from "./helpers.js";

let root = "";
afterEach(() => {
  if (root) cleanup(root);
});

const manifest = (entities: string[], count = 43) =>
  JSON.stringify({
    expected_count: count,
    entities: entities.map((t) => ({ table: t })),
  });

describe("GUARD-EM", () => {
  it("is a no-op before any migration exists", () => {
    root = makeRepo({ "supabase/entity-manifest.json": manifest([]) });
    expect(entityManifest(root)).toHaveLength(0);
  });

  it("rejects a table created but not listed", () => {
    root = makeRepo({
      "supabase/entity-manifest.json": manifest([]),
      "supabase/migrations/0002_p.sql": "CREATE TABLE vendors (id uuid);",
    });
    expect(entityManifest(root).some((x) => x.message.includes("vendors"))).toBe(true);
  });

  it("rejects a vendor/vendors style duplicate entity", () => {
    root = makeRepo({
      "supabase/entity-manifest.json": manifest(["vendors", "vendor"]),
      "supabase/migrations/0002_p.sql":
        "CREATE TABLE vendors (id uuid);\nCREATE TABLE vendor (id uuid);",
    });
    expect(entityManifest(root).some((x) => x.message.includes("collide"))).toBe(true);
  });

  it("rejects an expected_count other than 43", () => {
    root = makeRepo({
      "supabase/entity-manifest.json": manifest(["vendors"], 44),
      "supabase/migrations/0002_p.sql": "CREATE TABLE vendors (id uuid);",
    });
    expect(entityManifest(root).some((x) => x.message.includes("must be 43"))).toBe(true);
  });
});
