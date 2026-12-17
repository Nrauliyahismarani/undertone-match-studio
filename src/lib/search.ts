/** Drops empty values so cleared filters leave the URL. */
export function compactSearch<K extends string>(
  values: { [P in K]?: string | undefined },
): Partial<Record<K, string>> {
  const out: Partial<Record<K, string>> = {};
  for (const key of Object.keys(values) as K[]) {
    const value = values[key];
    if (value) out[key] = value;
  }
  return out;
}

export function readString(search: Record<string, unknown>, key: string): string | undefined {
  const value = search[key];
  return typeof value === "string" && value.length > 0 ? value : undefined;
}
