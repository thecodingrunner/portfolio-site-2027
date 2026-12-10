"use client";

import { useId, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Balloon } from "./Balloon";

export type CalloutViewProps = {
  /** The picture, rendered on the server and passed through */
  view: ReactNode;
  /** Its aspect ratio, e.g. "1226 / 768", so the box is sized before it loads */
  aspect: string;
  /** Shown in the view's address bar */
  url: string;
  caption: string;
  heading: string;
  /** At most 5 (the design system's limit); x and y are percentages of the picture */
  callouts: readonly { x: number; y: number; title: string; text: string }[];
};

/**
 * The drawing view and its callout list. Pointing at, focusing or tapping
 * a callout highlights its balloon on the view. This is the page's only
 * client island: the highlight is the one piece of shared UI state, and
 * the drawing arrives as server-rendered `view`.
 */
export function CalloutView({
  view,
  aspect,
  url,
  caption,
  heading,
  callouts,
}: CalloutViewProps) {
  const [active, setActive] = useState<number | null>(null);
  const headingId = useId();

  return (
    <div className="grid grid-cols-[minmax(0,8fr)_minmax(0,4fr)] items-start gap-8 @max-narrow:grid-cols-1 @max-narrow:gap-7">
      <figure className="flex flex-col gap-2.5">
        <div className="card-view aspect-auto border-draft">
          <div
            className="flex h-7.5 items-center border-b border-line px-3"
            aria-hidden="true"
          >
            {/* 11px: the address bar is a miniature, smaller than any label */}
            <span className="max-w-95 flex-1 truncate border border-rule px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {url}
            </span>
          </div>
          {/* The aspect ratio is content (each screenshot's own), so inline */}
          <div
            className="relative"
            style={{ aspectRatio: aspect }}
            data-picture
          >
            {view}
            {callouts.map((c, i) => (
              <Balloon key={i} n={i + 1} at={c} active={active === i} />
            ))}
          </div>
        </div>
        <figcaption className="label">{caption}</figcaption>
      </figure>

      <div className="flex flex-col gap-1">
        <h2 id={headingId} className="label mb-2 text-ink">
          {heading}
        </h2>
        <ol aria-labelledby={headingId}>
          {callouts.map((c, i) => (
            <li key={i}>
              {/* A button so it's reachable by keyboard and tap; it changes
                  only the highlight, which is visual. */}
              <button
                type="button"
                className={cx(
                  "callout w-full cursor-default text-left",
                  active === i && "callout-active",
                )}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
              >
                <span className="flex h-6 items-center" aria-hidden="true">
                  <Balloon n={i + 1} active={active === i} />
                  <span className="leader" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-semibold">{c.title}</span>
                  <span className="text-sm text-muted">{c.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
