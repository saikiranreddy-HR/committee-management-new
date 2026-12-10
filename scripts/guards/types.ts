export interface Violation {
  readonly guard: string;
  readonly file: string;
  readonly line?: number;
  readonly message: string;
}

export function v(
  guard: string,
  file: string,
  message: string,
  line?: number,
): Violation {
  return line === undefined ? { guard, file, message } : { guard, file, line, message };
}
