import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/cx";

const ICONS = {
  next: "→",
  down: "↓",
  download: "↓",
  external: "↗",
} as const;

type Common = {
  variant?: "default" | "primary";
  /** sm is the 44px card size; md (default) is the 48px page size */
  size?: "md" | "sm";
  /** Trailing glyph, hidden from screen readers */
  icon?: keyof typeof ICONS;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & {
  href: string;
  /**
   * A file or another site: a plain <a> instead of next/link, so the
   * router doesn't try to prefetch it as a page.
   */
  native?: boolean;
};

type AsButton = Common &
  Omit<ComponentPropsWithoutRef<"button">, keyof Common> & { href?: never };

export type ButtonProps = AsLink | AsButton;

/** A link when given href, otherwise a <button>. Same look either way. */
export function Button({
  variant = "default",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cx(
    "btn",
    variant === "primary" && "btn-primary",
    size === "sm" && "btn-sm",
    className,
  );
  const content = (
    <>
      {children}
      {icon && <span aria-hidden="true">{ICONS[icon]}</span>}
    </>
  );

  if (rest.href !== undefined) {
    const { href, native } = rest;
    return native ? (
      <a href={href} className={classes}>
        {content}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  // href is undefined here, so spreading it renders nothing
  const { type = "button", ...buttonProps } = rest;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
