export const THEMES = ["paper", "blueprint"] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_MAP = {
  light: "paper",
  dark: "blueprint",
} satisfies Record<"light" | "dark", Theme>;
export const STORAGE_KEY = "theme";
