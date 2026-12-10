import Image from "next/image";
import { hasPlaceholder } from "@/lib/content-checks";
import { ViewSchematic, type ViewSchematicProps } from "./ViewSchematic";

export type DrawingViewProps = {
  /** Shown in the view's address bar */
  url: string;
  /** A screenshot in public/, or a placeholder until there is one */
  image: string;
  alt: string;
  /** Drawn while the image is a placeholder */
  schematic?: ViewSchematicProps["kind"];
  route?: ViewSchematicProps["route"];
};

/**
 * The project's "View A": a browser frame with the screenshot, or its
 * schematic until there is one. Fills its parent, which fixes the
 * aspect ratio, so the image can't shift the layout as it loads.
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
        {hasPlaceholder(image) ? (
          <ViewSchematic kind={schematic} label={alt} route={route} />
        ) : (
          <Image
            src={image}
            alt={alt}
            fill
            // The view is 8/12 of the sheet on desktop, full width on mobile
            sizes="(min-width: 820px) 66vw, 100vw"
            className="object-cover object-top"
          />
        )}
      </div>
    </>
  );
}
