import Image from "next/image";
import { ViewSchematic, type ViewSchematicProps } from "./ViewSchematic";

type Screenshot = { src: string; width: number; height: number };

export type DrawingViewProps = {
  /** A screenshot in public/, or a placeholder (any string) until there is one */
  image: Screenshot | string;
  alt: string;
  /** Drawn while the image is a placeholder */
  schematic?: ViewSchematicProps["kind"];
  route?: ViewSchematicProps["route"];
};

/** The schematics' viewBox, 800 × 470 */
const SCHEMATIC_ASPECT = "800 / 470";

/**
 * The view's aspect ratio: the screenshot's own, or the schematic's. The
 * box is sized from it before anything loads, so nothing shifts.
 */
export function drawingAspect(image: DrawingViewProps["image"]) {
  return typeof image === "string"
    ? SCHEMATIC_ASPECT
    : `${image.width} / ${image.height}`;
}

/**
 * The picture in a project's "View A": the screenshot, or its schematic
 * until there is one. Fills its parent, whose aspect ratio comes from
 * drawingAspect.
 */
export function DrawingView({
  image,
  alt,
  schematic,
  route,
}: DrawingViewProps) {
  if (typeof image === "string") {
    return <ViewSchematic kind={schematic} label={alt} route={route} />;
  }
  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      // The view is 8/12 of the sheet on desktop, full width on mobile
      sizes="(min-width: 820px) 66vw, 100vw"
      // View A is the sheet's main picture and usually its largest paint,
      // so it loads up front rather than lazily
      preload
      className="object-cover"
    />
  );
}
