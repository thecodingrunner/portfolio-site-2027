/**
 * A value still to be filled in, written in brackets and capitals:
 * "[EMAIL]", "[ARENA-URL]", "[JA: ARENA-LEAD]". Never invented copy.
 */
export type Placeholder = `[${string}]`;

// Capitals first, so "[0]" and "[optional]" aren't mistaken for placeholders.
const PLACEHOLDER = /\[[A-Z][A-Z0-9 :·_.,/–-]*\]/g;

/** Every string in a content tree, with a readable path to it. */
function* strings(value: unknown, path: string): Generator<[string, string]> {
  if (typeof value === "string") {
    yield [path, value];
  } else if (Array.isArray(value)) {
    for (const [i, v] of value.entries()) yield* strings(v, `${path}[${i}]`);
  } else if (value !== null && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      yield* strings(v, path ? `${path}.${k}` : k);
    }
  }
}

/** Paths of empty or whitespace-only strings: the gaps `tsc` can't see. */
export function findEmptyStrings(content: unknown, root = ""): string[] {
  return [...strings(content, root)]
    .filter(([, s]) => s.trim() === "")
    .map(([path]) => path);
}

/**
 * Throws if any string is empty. Content modules call this as they load,
 * so an empty string (`ja: ""`) fails the build rather than shipping.
 */
export function assertComplete<T>(content: T, name: string): T {
  const empty = findEmptyStrings(content, name);
  if (empty.length > 0) {
    throw new Error(
      `Content is incomplete. Empty strings at:\n  ${empty.join("\n  ")}`,
    );
  }
  return content;
}

export type FoundPlaceholder = { path: string; placeholder: string };

/** Every unfilled placeholder in a content tree, in order. */
export function findPlaceholders(
  content: unknown,
  root = "",
): FoundPlaceholder[] {
  return [...strings(content, root)].flatMap(([path, s]) =>
    [...s.matchAll(PLACEHOLDER)].map((m) => ({ path, placeholder: m[0] })),
  );
}

/** Whether a value still holds a placeholder, e.g. a URL not yet known */
export function hasPlaceholder(value: string): boolean {
  return new RegExp(PLACEHOLDER.source).test(value);
}
