import { tags, type Locale } from '@/data/laws';

export const SITE_URL = 'https://kanywst.github.io/hammurabi';
export const REPO_URL = 'https://github.com/kanywst/hammurabi';
export const DATA_URL = `${REPO_URL}/blob/main/data/laws.yaml`;

export const LOCALES: Locale[] = ['en', 'ja'];
export const DEFAULT_LOCALE: Locale = 'en';

/** The html lang attribute for a locale. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', ja: 'ja' };

/** The og:locale for a locale. */
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', ja: 'ja_JP' };

/** The banner shared by pages that have no share card of their own. */
export const SITE_IMAGE = {
  url: `${SITE_URL}/banner-stele.jpg`,
  width: 1600,
  height: 640,
};

/** The two kinds of page that have their own URL under a locale. */
type Section = 'laws' | 'columns';

/**
 * Route for a page, relative to the site root. English is unprefixed so the URL
 * the site was first published under keeps working; Japanese lives under /ja.
 * Trailing slashes everywhere, because `trailingSlash: true` is what makes the
 * static export serve directory URLs correctly on GitHub Pages.
 */
function pathFor(locale: Locale, section?: Section, key?: string): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return section && key ? `${prefix}/${section}/${key}/` : `${prefix}/`;
}

/** Route for the codex home, or for a law when given its slug. */
export function routeFor(locale: Locale, slug?: string): string {
  return pathFor(locale, slug ? 'laws' : undefined, slug);
}

/** Route for a column. */
export function columnRouteFor(locale: Locale, key: string): string {
  return pathFor(locale, 'columns', key);
}

/** Absolute URL for a page — used for canonicals, hreflang, sitemap and JSON-LD. */
export function urlFor(locale: Locale, slug?: string): string {
  return `${SITE_URL}${routeFor(locale, slug)}`;
}

/** Absolute URL for a column. */
export function columnUrlFor(locale: Locale, key: string): string {
  return `${SITE_URL}${columnRouteFor(locale, key)}`;
}

/** hreflang map for a page given its absolute-URL builder. */
export function languagesFor(url: (locale: Locale) => string) {
  return {
    en: url('en'),
    ja: url('ja'),
    'x-default': url(DEFAULT_LOCALE),
  };
}

function alternates(locale: Locale, url: (locale: Locale) => string) {
  return {
    canonical: url(locale),
    languages: languagesFor(url),
    // Lets a feed reader find the RSS feed from any page.
    types: {
      'application/rss+xml': `${urlFor(locale)}feed.xml`,
    },
  };
}

/**
 * Canonical + hreflang for one page. The canonical is the page's own URL — the
 * two locales are alternates of each other, not duplicates of the English one.
 */
export function alternatesFor(locale: Locale, slug?: string) {
  return alternates(locale, (l) => urlFor(l, slug));
}

/** Canonical + hreflang for a column. */
export function columnAlternatesFor(locale: Locale, key: string) {
  return alternates(locale, (l) => columnUrlFor(l, key));
}

/** How an article is numbered in each language, as a statute book would:
 *  "§ 7" in English, "第7条" in Japanese. Display only; the slug is the identity. */
export function articleLabel(locale: Locale, number: number): string {
  return locale === 'ja' ? `第${number}条` : `§ ${number}`;
}

/** § 07 — display only. */
export function article(number: number): string {
  return String(number).padStart(2, '0');
}

/** A file under public/, with the GitHub Pages sub-path in production. next/link
 *  adds the base path to routes, but a plain <img src> does not. */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}

/** A category's seal colour: hues spread evenly round the OKLCH wheel, in the
 *  order the categories are declared, so each one is recognisably its own. */
export function hueFor(tag: string): number {
  const index = Math.max(
    0,
    tags.findIndex((t) => t.key === tag)
  );
  return Math.round(20 + (index * 360) / tags.length) % 360;
}
