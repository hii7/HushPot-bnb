export type Result<Value, Failure extends string> =
  | { ok: true; value: Value }
  | { ok: false; error: Failure };

export function succeed<Value>(value: Value): { ok: true; value: Value } {
  return { ok: true, value };
}

export function fail<Failure extends string>(error: Failure): { ok: false; error: Failure } {
  return { ok: false, error };
}
