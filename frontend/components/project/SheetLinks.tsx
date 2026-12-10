import Link from "next/link";
import type { SheetRef } from "@/content";

export type SheetLinksProps = {
  label: string;
  prev: SheetRef;
  next: SheetRef;
};

/** Previous and next sheet in the drawing set, at the foot of a project */
export function SheetLinks({ label, prev, next }: SheetLinksProps) {
  return (
    <nav aria-label={label} className="mt-14 grid grid-cols-2 gap-3">
      <Link href={prev.href} className="sheet-link" rel="prev">
        <span className="label">
          <span aria-hidden="true">← </span>
          {prev.label}
        </span>
        <span className="sheet-link-title">{prev.name}</span>
      </Link>
      <Link href={next.href} className="sheet-link text-right" rel="next">
        <span className="label">
          {next.label}
          <span aria-hidden="true"> →</span>
        </span>
        <span className="sheet-link-title">{next.name}</span>
      </Link>
    </nav>
  );
}
