import { files, read } from "./fs.js";
import { v, type Violation } from "./types.js";

const GUARD = "forbidden-patterns";

export function forbiddenPatterns(root: string): Violation[] {
  const out: Violation[] = [];

  // 1. Browser-exposed secrets.
  const envScope = files(root, [".env.example", "apps/**/*.{ts,tsx}"]);
  for (const f of envScope) {
    const text = read(root, f);
    const hits = text.match(
      /VITE_[A-Z0-9_]*(SERVICE_ROLE|PRIVATE_KEY|SECRET|PASSWORD)[A-Z0-9_]*/g,
    );
    if (hits) {
      out.push(
        v(GUARD, f, `browser-exposed secret var: ${[...new Set(hits)].join(", ")}`),
      );
    }
  }

  // 2. Floating-point parsing of money fields.
  const tsScope = files(
    root,
    ["apps/**/*.{ts,tsx}", "packages/**/*.{ts,tsx}"],
    ["**/*.test.*"],
  );
  for (const f of tsScope) {
    const text = read(root, f);
    const callRe = /\b(?:parseFloat|Number)\s*\(([^)]+)\)/g;
    let m: RegExpExecArray | null;
    while ((m = callRe.exec(text)) !== null) {
      const arg = m[1] ?? "";
      if (/(?:_minor_units|minor_units|_paise|\.amount\b)/.test(arg)) {
        out.push(
          v(
            GUARD,
            f,
            "floating-point parse of a money value (use BigInt / integer paise)",
          ),
        );
        break;
      }
    }
  }

  // 3. INTEGER money columns in SQL.
  const sqlScope = files(root, ["supabase/**/*.sql"]);
  for (const f of sqlScope) {
    const text = read(root, f);
    text.split("\n").forEach((line, i) => {
      if (/\b\w*_minor_units\b\s+integer\b/i.test(line)) {
        out.push(
          v(GUARD, f, "_minor_units column declared INTEGER (must be BIGINT)", i + 1),
        );
      }
    });
  }

  // 4. Direct financial table writes from the browser.
  const webScope = files(root, ["apps/web/**/*.{ts,tsx}"], ["**/*.test.*"]);
  const financialTables = [
    "transactions",
    "commitments",
    "audit_events",
    "attribution_corrections",
  ];
  for (const f of webScope) {
    const text = read(root, f);
    for (const table of financialTables) {
      const re = new RegExp(
        `\\.from\\(\\s*['"\`]${table}['"\`]\\s*\\)\\s*\\.\\s*(insert|update|delete|upsert)`,
      );
      if (re.test(text)) {
        out.push(
          v(GUARD, f, `direct ${table} write from the browser (must go through an RPC)`),
        );
      }
    }
  }

  // 5. Logging secrets.
  const logScope = files(
    root,
    ["apps/**/*.{ts,tsx}", "scripts/**/*.ts"],
    ["**/*.test.*"],
  );
  for (const f of logScope) {
    const text = read(root, f);
    if (/console\.[a-z]+\([^)]*\b(password|service_role|private_key)\b/i.test(text)) {
      out.push(v(GUARD, f, "logging a secret value"));
    }
  }

  // 6. Demo isolation: SELECT FROM projects without is_demo filter.
  const identityAllow = /000[1-3]_|identity|users|bootstrap/i;
  for (const f of sqlScope) {
    if (identityAllow.test(f)) continue;
    for (const stmt of read(root, f).toLowerCase().split(";")) {
      if (/\bfrom\s+projects\b/.test(stmt) && !/is_demo/.test(stmt)) {
        out.push(
          v(
            GUARD,
            f,
            "'FROM projects' without an is_demo filter (demo isolation, Inv 87)",
          ),
        );
      }
    }
  }

  return out;
}
