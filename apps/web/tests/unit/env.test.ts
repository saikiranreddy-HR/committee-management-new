import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("ENV-001 env template", () => {
  it("never exposes a service-role key to the browser", () => {
    const text = readFileSync(
      new URL("../../../../.env.example", import.meta.url),
      "utf8",
    );
    const browserVars = text
      .split("\n")
      .filter((l) => l.startsWith("VITE_"))
      .map((l) => l.split("=")[0] ?? "");
    for (const name of browserVars) {
      expect(name).not.toMatch(/SERVICE_ROLE|PRIVATE|SECRET|PASSWORD/);
    }
  });
});
