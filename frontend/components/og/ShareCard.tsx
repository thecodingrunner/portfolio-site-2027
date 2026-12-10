// The image shown when a page is shared: a sheet with its title block.
// Rendered by Satori (next/og), not the browser, so it can't use classes or
// CSS variables: colours arrive as props read from globals.css, and sizes
// are pixels on the fixed 1200 × 630 canvas (Open Graph's size).

export const SHARE_SIZE = { width: 1200, height: 630 };

export type ShareCardProps = {
  /** The paper theme's colours, from themeColours() */
  colours: Record<string, string>;
  /** Mono label at the top, e.g. "FM-04 · Sheet 04 of 07 — Project" */
  kicker: string;
  title: string;
  /** A second line under the title (the katakana reading), if any */
  reading?: string | null;
  subtitle: string;
  site: string;
  titleBlock: {
    labels: [string, string, string];
    values: [string, string, string];
  };
};

export function ShareCard({
  colours: c,
  kicker,
  title,
  reading,
  subtitle,
  site,
  titleBlock,
}: ShareCardProps) {
  const mono = {
    fontFamily: "Plex Mono, Plex Sans",
    fontWeight: 500,
    textTransform: "uppercase" as const,
    letterSpacing: 2,
  };
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 36,
        background: c.paper,
        fontFamily: "Plex Sans",
        color: c.ink,
      }}
    >
      {/* The sheet: a double border, as on the cover */}
      <div
        style={{
          flex: 1,
          display: "flex",
          padding: 6,
          border: `2px solid ${c.line}`,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "44px 56px 36px",
            border: `1px solid ${c.line}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 22,
              color: c.muted,
              ...mono,
            }}
          >
            <span>{kicker}</span>
            <span>{site}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 92,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: -2,
              }}
            >
              {title}
            </div>
            {reading && (
              <div style={{ marginTop: 10, fontSize: 32, color: c.muted }}>
                {reading}
              </div>
            )}
            {/* The redline: one short stroke, the site's accent */}
            <div
              style={{
                width: 120,
                height: 5,
                margin: "28px 0 24px",
                background: c.red,
              }}
            />
            <div
              style={{
                fontSize: 32,
                lineHeight: 1.4,
                maxWidth: 900,
                maxHeight: 135,
                overflow: "hidden",
              }}
            >
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ display: "flex", border: `1.5px solid ${c.line}` }}>
              {titleBlock.labels.map((label, i) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "8px 16px",
                    borderLeft: i === 0 ? "none" : `1px solid ${c.line}`,
                  }}
                >
                  <span style={{ fontSize: 15, color: c.muted, ...mono }}>
                    {label}
                  </span>
                  <span style={{ fontSize: 20, ...mono, letterSpacing: 1 }}>
                    {titleBlock.values[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
