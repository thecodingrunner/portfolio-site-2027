"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

export type HeaderMenuProps = {
  labels: { open: string; close: string };
  /** The sheet links and switches, rendered on the server */
  children: ReactNode;
};

/**
 * On a phone, the header's links and switches live in a panel from the
 * right, opened by a Menu button. On wider screens the button is hidden
 * and the children sit in the header strip as usual (CSS does both; the
 * open state here only matters on a phone).
 *
 * Closes on Escape, on choosing a link, on tapping outside, and when focus
 * leaves the panel, so it never traps the keyboard.
 */
export function HeaderMenu({ labels, children }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Opening moves focus to the first link, so the panel is read next
  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (open && e.key === "Escape") close(true);
  };
  // A sheet link scrolls this page, so the panel has to get out of the way
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest("a")) close(false);
  };
  const onBlur = (e: FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (next && !panel.current?.contains(next) && next !== button.current) {
      close(false);
    }
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
      >
        {open ? labels.close : labels.open}
        <span aria-hidden="true">{open ? "✕" : "☰"}</span>
      </button>
      {open && (
        <div
          className="menu-backdrop"
          aria-hidden="true"
          onClick={() => close(false)}
        />
      )}
      <div
        ref={panel}
        id={panelId}
        className="header-menu"
        data-open={open}
        onKeyDown={onKeyDown}
        onClick={onClick}
        onBlur={onBlur}
      >
        {children}
      </div>
    </>
  );
}
