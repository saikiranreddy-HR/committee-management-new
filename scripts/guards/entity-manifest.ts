import { exists, files, read } from "./fs.js";
import { v, type Violation } from "./types.js";

const GUARD = "entity-manifest";
const MANIFEST = "supabase/entity-manifest.json";
export const EXPECTED_ENTITIES = 43;

interface Manifest {
  expected_count: number;
  entities: { table: string }[];
}

export function entityManifest(root: string): Violation[] {
  if (!exists(root, MANIFEST)) {
    return [v(GUARD, MANIFEST, "entity manifest is missing")];
  }

  const created = new Set<string>();
  for (const f of files(root, ["supabase/migrations/**/*.sql"])) {
    for (const m of read(root, f).matchAll(
      /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?"?(\w+)"?/gi,
    )) {
      created.add((m[1] as string).toLowerCase());
    }
  }

  // No migrations yet (pre PR-06): nothing to reconcile.
  if (created.size === 0) return [];

  const manifest = JSON.parse(read(root, MANIFEST)) as Manifest;
  const out: Violation[] = [];
  const listed = manifest.entities.map((e) => e.table.toLowerCase());

  if (manifest.expected_count !== EXPECTED_ENTITIES) {
    out.push(
      v(
        GUARD,
        MANIFEST,
        `expected_count is ${manifest.expected_count}, must be ${EXPECTED_ENTITIES}`,
      ),
    );
  }
  if (listed.length !== manifest.expected_count) {
    out.push(
      v(
        GUARD,
        MANIFEST,
        `manifest lists ${listed.length} entities, expected_count says ${manifest.expected_count}`,
      ),
    );
  }

  const norm = (t: string) => t.replace(/s$/, "");
  const byNorm = new Map<string, string[]>();
  for (const t of listed) byNorm.set(norm(t), [...(byNorm.get(norm(t)) ?? []), t]);
  for (const [key, group] of byNorm) {
    if (group.length > 1) {
      out.push(
        v(
          GUARD,
          MANIFEST,
          `entities collide on logical name '${key}': ${group.join(", ")}`,
        ),
      );
    }
  }

  for (const t of created) {
    if (!listed.includes(t)) {
      out.push(
        v(GUARD, MANIFEST, `migration creates '${t}' which is not in the manifest`),
      );
    }
  }
  for (const t of listed) {
    if (!created.has(t))
      out.push(v(GUARD, MANIFEST, `manifest lists '${t}' with no CREATE TABLE`));
  }

  return out;
}
