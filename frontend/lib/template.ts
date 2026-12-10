/**
 * Fills {token}s in a translated string. Each language puts the values
 * where its grammar wants them. Throws if the template and the values
 * don't match, so a typo in one language fails the build instead of
 * showing "{sheet}" on the page.
 */
export function fillTemplate(
  template: string,
  values: Record<string, string>,
): string {
  const used = new Set<string>();
  const filled = template.replace(/\{(\w+)\}/g, (_, token: string) => {
    const value = values[token];
    if (value === undefined) {
      throw new Error(
        `Template "${template}" uses {${token}}, which wasn't given`,
      );
    }
    used.add(token);
    return value;
  });
  const unused = Object.keys(values).filter((k) => !used.has(k));
  if (unused.length > 0) {
    throw new Error(
      `Template "${template}" doesn't use {${unused.join("}, {")}}`,
    );
  }
  return filled;
}
