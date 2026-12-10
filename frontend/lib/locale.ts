export const LOCALES = ["en", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Each language's name in that language, for the language switch */
export const LOCALE_NAMES: Record<Locale, string> = { en: "EN", ja: "日本語" };

/**
 * The same page in another language: swap (or add) the locale prefix.
 * Slugs are shared between languages, so nothing else changes (brief §8).
 */
export function pathInLocale(pathname: string, locale: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  const tail = isLocale(first) ? rest : [first, ...rest].filter(Boolean);
  return ["", locale, ...tail].join("/");
}

/**
 * User-facing text, in both languages. Typing every string this way means
 * a missing Japanese string fails `tsc`, and so `next build`.
 */
export type L10n = { readonly en: string; readonly ja: string };

/**
 * Text deliberately shown in one language only: null means "nothing here
 * in this language" (e.g. the katakana name reading on the Japanese cover).
 * The data layer decides, so components still never check the locale.
 */
export type L10nOptional = {
  readonly en: string | null;
  readonly ja: string | null;
};

/** A pair whose text is the same in both languages, such as "React". */
export function both(text: string): L10n {
  return { en: text, ja: text };
}

/** T with every { en, ja } pair replaced by a plain string. */
export type Localized<T> = T extends L10n
  ? string
  : T extends L10nOptional
    ? string | null
    : T extends readonly (infer E)[]
      ? Localized<E>[]
      : T extends object
        ? { -readonly [K in keyof T]: Localized<T[K]> }
        : T;

const isText = (v: unknown) => typeof v === "string" || v === null;

function isPair(value: object): value is L10nOptional {
  const { en, ja } = value as Record<string, unknown>;
  return Object.keys(value).length === 2 && isText(en) && isText(ja);
}

/**
 * Locale flattening: the data layer resolves the locale once, so
 * components only ever see plain strings and never check the language.
 */
export function localize<T>(content: T, locale: Locale): Localized<T> {
  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk);
    if (value !== null && typeof value === "object") {
      if (isPair(value)) return value[locale];
      return Object.fromEntries(
        Object.entries(value).map(([k, v]) => [k, walk(v)]),
      );
    }
    return value;
  };
  return walk(content) as Localized<T>;
}
