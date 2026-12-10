export type TitleBlockLabels = {
  dwg: string;
  title: string;
  scale: string;
  rev: string;
  date: string;
  drawn: string;
};

type Common = {
  /** Field names, already resolved for the page's locale */
  labels: TitleBlockLabels;
  dwg: string;
  title: string;
  rev: string;
};

export type TitleBlockProps =
  | (Common & { variant: "full"; scale: string; date: string; drawnBy: string })
  | (Common & { variant: "compact" });

/**
 * The drawing's title block. Full on the cover (dwg, title, scale, rev,
 * date, drawn by); compact on every other sheet (dwg, title, rev).
 */
export function TitleBlock(props: TitleBlockProps) {
  const { labels, dwg, title, rev } = props;

  const fields =
    props.variant === "full"
      ? [
          { label: labels.dwg, value: dwg },
          { label: labels.title, value: title, wide: true },
          { label: labels.scale, value: props.scale },
          { label: labels.rev, value: rev },
          { label: labels.date, value: props.date },
          { label: labels.drawn, value: props.drawnBy },
        ]
      : [
          { label: labels.dwg, value: dwg },
          { label: labels.title, value: title },
          { label: labels.rev, value: rev },
        ];

  return (
    <dl
      className={
        props.variant === "full" ? "title-block" : "title-block-compact"
      }
    >
      {fields.map((f) => (
        <div key={f.label} className={"wide" in f ? "col-span-3" : undefined}>
          <dt className="label">{f.label}</dt>
          <dd className="title-block-value">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
