import type { LocalizedSite } from "@/content";
import type { Locale } from "@/lib/locale";
import { HeaderMenu } from "./HeaderMenu";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

export type SiteHeaderProps = {
  header: LocalizedSite["header"];
  /** The home page in this locale, e.g. "/ja"; sheet links hang off it */
  homeHref: string;
  /** Marks the current language in the switch */
  locale: Locale;
};

/**
 * The header strip: the FM mark, links to each home sheet, and the
 * language and theme switches. On a phone they move into a menu panel.
 */
export function SiteHeader({ header, homeHref, locale }: SiteHeaderProps) {
  return (
    <header className="header-strip">
      {/* The monogram is the logo, the same in both languages. Its name
          starts with what's visible ("FM"), so voice control can say it. */}
      <a href={`${homeHref}#cover`} className="mark">
        FM<span className="sr-only">, {header.homeLabel}</span>
      </a>
      <HeaderMenu labels={header.menu}>
        <nav className="nav" aria-label={header.navLabel}>
          {header.nav.map((item) => (
            <a
              key={item.target}
              href={`${homeHref}#${item.target}`}
              className="nav-link"
            >
              <span className="nav-index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <LanguageSwitch label={header.languageLabel} current={locale} />
        <ThemeSwitch labels={{ group: header.themeLabel, ...header.themes }} />
      </HeaderMenu>
    </header>
  );
}
