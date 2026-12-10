import { SpecTable, type SpecRow } from "@/components/data/SpecTable";
import { cx } from "@/lib/cx";

export type CaseStudyProps = {
  id: string;
  heading: string;
  /** Problem, approach, outcome, in that order; the outcome is set in red */
  sections: readonly { label: string; text: string }[];
  data: { title: string; tag: string; rows: readonly SpecRow[] };
};

/** The write-up beside the project's data table */
export function CaseStudy({ id, heading, sections, data }: CaseStudyProps) {
  const last = sections.length - 1;
  return (
    <div
      id={id}
      className="mt-16 grid scroll-mt-4 grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 @max-narrow:grid-cols-1 @max-narrow:gap-7"
    >
      {/* 1.5px: the draft line weight, opening the write-up */}
      <div className="flex flex-col border-t-[1.5px] border-line">
        <h2 className="pt-4 pb-2 text-h2-m">{heading}</h2>
        {sections.map((s, i) => (
          // 120px holds the longest section label in either language
          <section
            key={s.label}
            className="grid grid-cols-[120px_minmax(0,1fr)] gap-5 border-t border-rule py-4.5 @max-narrow:grid-cols-1 @max-narrow:gap-1.5"
          >
            <h3 className={cx("label text-ink", i === last && "text-red-text")}>
              <span className="nav-index">
                {String(i + 1).padStart(2, "0")} ·
              </span>{" "}
              {s.label}
            </h3>
            <p className="max-w-measure">{s.text}</p>
          </section>
        ))}
      </div>
      <div className="self-start">
        <SpecTable title={data.title} tag={data.tag} rows={data.rows} />
      </div>
    </div>
  );
}
