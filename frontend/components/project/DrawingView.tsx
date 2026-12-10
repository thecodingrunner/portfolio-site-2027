import Image from "next/image";
import { ViewSchematic, type ViewSchematicProps } from "./ViewSchematic";

export type DrawingViewProps = {
  /** Shown in the view's address bar */
  url: string;
  /** A screenshot in public/, if the view shows one instead of its drawing */
  image?: string;
  alt: string;
  /** The line drawing of the product's screen (the default view) */
  schematic?: ViewSchematicProps["kind"];
  route?: ViewSchematicProps["route"];
};

/**
 * The project's "View A": a browser frame holding a line drawing of the
 * product's screen, which suits the sheet better than a screenshot. Fills
 * its parent, which fixes the aspect ratio, so nothing shifts as it loads.
 */
export function DrawingView({
  url,
  image,
  alt,
  schematic,
  route,
}: DrawingViewProps) {
  return (
    <>
      <div
        className="flex h-7.5 items-center border-b border-line px-3"
        aria-hidden="true"
      >
        {/* 11px: the address bar is a miniature, smaller than any label */}
        <span className="max-w-95 flex-1 truncate border border-rule px-2.5 py-0.5 font-mono text-[11px] text-muted">
          {url}
        </span>
      </div>
      <div className="absolute inset-x-0 top-7.5 bottom-0">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            // The view is 8/12 of the sheet on desktop, full width on mobile
            sizes="(min-width: 820px) 66vw, 100vw"
            // The sheet's largest paint, so it loads up front, not lazily
            preload
            className="object-cover object-top"
          />
        ) : (
          <ViewSchematic kind={schematic} label={alt} route={route} />
        )}
      </div>
    </>
  );
}
