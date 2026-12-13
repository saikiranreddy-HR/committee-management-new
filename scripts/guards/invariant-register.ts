import { exists, read } from "./fs.js";
import { v, type Violation } from "./types.js";

const GUARD = "invariant-register";
const REGISTER = "docs/invariants.md";
export const EXPECTED_INVARIANTS = 87;

export function invariantRegister(root: string): Violation[] {
  // The register is created in PR-04. Before that, this guard is a no-op.
  if (!exists(root, REGISTER)) return [];

  const text = read(root, REGISTER);
  const out: Violation[] = [];
  const rowIds: string[] = [];

  for (const m of text.matchAll(/^\|\s*(INVARIANT-(\d{2}))\s*\|([^\n]*)\|\s*$/gm)) {
    rowIds.push(m[1] as string);
    const testRef =
      (m[3] as string)
        .split("|")
        .map((c) => c.trim())
        .at(-1) ?? "";
    if (testRef.startsWith("supabase/") && !exists(root, testRef)) {
      out.push(v(GUARD, REGISTER, `${m[1]} references missing test file ${testRef}`));
    }
  }

  const seen = new Set<string>();
  for (const id of rowIds) {
    if (seen.has(id)) out.push(v(GUARD, REGISTER, `${id} has a duplicate row`));
    seen.add(id);
  }

  for (let n = 1; n <= EXPECTED_INVARIANTS; n++) {
    const id = `INVARIANT-${String(n).padStart(2, "0")}`;
    if (!seen.has(id)) out.push(v(GUARD, REGISTER, `${id} is missing from the register`));
  }

  return out;
}
