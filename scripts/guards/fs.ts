import fg from "fast-glob";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function files(root: string, patterns: string[], ignore: string[] = []): string[] {
  return fg.sync(patterns, {
    cwd: root,
    ignore: ["**/node_modules/**", "**/dist/**", "**/coverage/**", ...ignore],
    dot: true,
  });
}

export function read(root: string, rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

export function exists(root: string, rel: string): boolean {
  return existsSync(join(root, rel));
}
