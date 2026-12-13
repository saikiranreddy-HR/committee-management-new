import { entityManifest } from "./guards/entity-manifest.js";
import { forbiddenPatterns } from "./guards/forbidden-patterns.js";
import { invariantRegister } from "./guards/invariant-register.js";
import { skippedTests } from "./guards/skipped-tests.js";
import type { Violation } from "./guards/types.js";

const root = process.cwd();
const guards: [string, (r: string) => Violation[]][] = [
  ["forbidden-patterns", forbiddenPatterns],
  ["skipped-tests", skippedTests],
  ["invariant-register", invariantRegister],
  ["entity-manifest", entityManifest],
];

let total = 0;
for (const [name, fn] of guards) {
  const violations = fn(root);
  total += violations.length;
  if (violations.length === 0) {
    console.log(`  ok   ${name}`);
  } else {
    console.error(`  FAIL ${name} (${violations.length})`);
    for (const x of violations) {
      console.error(`       ${x.file}${x.line ? ":" + x.line : ""}  ${x.message}`);
    }
  }
}

if (total > 0) {
  console.error(`\nGuards failed with ${total} violation(s).`);
  process.exit(1);
}
console.log("\nAll guards passed.");
