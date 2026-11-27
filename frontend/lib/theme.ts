export const THEMES = ["paper", "blueprint"] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_MAP = {
  light: "paper",
  dark: "blueprint",
} satisfies Record<"light" | "dark", Theme>;
export const STORAGE_KEY = "theme";

export function themeScript() {
  return `
    (function () {
        let savedTheme = null;
        const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

        try {
            savedTheme = localStorage[${JSON.stringify(STORAGE_KEY)}];
        } catch (e) {
        }

        if (savedTheme && ${JSON.stringify(THEMES)}.includes(savedTheme)) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        } else {
            document.documentElement.setAttribute('data-theme', prefersDarkScheme ? ${JSON.stringify(THEME_MAP.dark)} : ${JSON.stringify(THEME_MAP.light)});
        }
    })();
    `;
}
