import type { LocalizedSite } from "@/content";

export type SiteFooterProps = {
  footer: LocalizedSite["footer"];
};

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="site-foot">
      <p className="label">{footer.copyright}</p>
      <p className="label">{footer.note}</p>
    </footer>
  );
}
