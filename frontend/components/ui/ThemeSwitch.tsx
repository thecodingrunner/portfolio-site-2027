"use client";

import { useSyncExternalStore } from "react";
import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeToTheme,
  THEMES,
  type Theme,
} from "@/lib/theme";
import { SegmentedControl } from "./SegmentedControl";

export type ThemeSwitchProps = {
  /** Already resolved for the current locale: the group's accessible name and one label per theme. */
  labels: { group: string } & Record<Theme, string>;
};

/*
 * The visual active state comes from CSS, keyed on <html data-theme> (the
 * blueprint: variant), so it's right from first paint, before hydration.
 * Utilities beat the .seg component rules, so these classes decide the look.
 * Record<Theme, …> means adding a theme fails to compile until it's styled here.
 */
const ACTIVE_CLASSES: Record<Theme, string> = {
  paper:
    "bg-ink text-paper blueprint:bg-transparent blueprint:text-ink blueprint:hover:text-red-text",
  blueprint: "blueprint:bg-ink blueprint:text-paper",
};

/**
 * Paper | Blueprint segmented control. aria-pressed is the only part that
 * needs React state: it's read from the attribute with useSyncExternalStore,
 * and before hydration (server snapshot null) neither button is pressed.
 */
export function ThemeSwitch({ labels }: ThemeSwitchProps) {
  const current = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  return (
    <SegmentedControl label={labels.group}>
      {THEMES.map((theme) => (
        <button
          key={theme}
          type="button"
          aria-pressed={current === theme}
          onClick={() => applyTheme(theme)}
          className={ACTIVE_CLASSES[theme]}
        >
          {labels[theme]}
        </button>
      ))}
    </SegmentedControl>
  );
}
