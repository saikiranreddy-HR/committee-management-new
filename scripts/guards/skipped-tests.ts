import { files, read } from "./fs.js";
import { v, type Violation } from "./types.js";

const GUARD = "skipped-tests";
const TS_SKIP =
  /\b(it|test|describe)\s*\.\s*(skip|only|todo|fixme)\b|\bx(it|describe)\s*\(/;
const SQL_SKIP = /\b(skip|todo)\s*\(/i;

export function skippedTests(root: string): Violation[] {
  const out: Violation[] = [];
  const scope = files(
    root,
    [
      "apps/**/tests/**/*.{ts,tsx}",
      "apps/**/e2e/**/*.ts",
      "packages/*/tests/**/*.ts",
      "scripts/__tests__/**/*.ts",
      "supabase/tests/**/*.{sql,ts}",
    ],
    ["scripts/__tests__/skipped-tests.test.ts"],
  );

  for (const f of scope) {
    const rx = f.endsWith(".sql") ? SQL_SKIP : TS_SKIP;

    read(root, f)
      .split("\n")
      .forEach((line, i) => {
        const trimmed = line.trimStart();
        if (trimmed.startsWith("//") || trimmed.startsWith("--")) return;

        if (rx.test(line)) {
          out.push(v(GUARD, f, "skipped or focused test is not allowed", i + 1));
        }
      });
  }

  return out;
}
