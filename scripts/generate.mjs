#!/usr/bin/env node
/**
 * data/laws.yaml -> README.md, translations/ja.md, codex/<locale>/<category>.md,
 * website/src/data/laws.ts
 *
 * The README and translations/ja.md are the front door: what the codex is, where
 * to start, and an index. The articles themselves are written to one file per
 * category under codex/, so no single page grows past what GitHub will render.
 *
 * Run with --check to fail instead of writing when a target is out of date.
 * That is what CI uses, so a pull request that edits a generated file by hand,
 * or edits the data without regenerating, cannot merge.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { anchor, article, heading, loadFigures, requireCodex, ROOT, SITE_URL } from './lib/codex.mjs';

/* Figures, if `npm run generate:diagrams` has been run. They are optional so a
   contributor editing a law never has to build the site to regenerate the
   markdown. */
const MANIFEST = join(ROOT, 'assets', 'diagrams', 'manifest.json');
const diagrams = existsSync(MANIFEST)
  ? JSON.parse(readFileSync(MANIFEST, 'utf8'))
  : {};

const escapeAttr = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/**
 * A figure that follows the reader's GitHub theme. An SVG loaded through <img>
 * cannot see the page's colours, so there are two files and <picture> picks.
 */
function figure(law, locale) {
  const entry = diagrams[law.slug]?.[locale];
  if (!entry) return null;
  const base = '../../assets/diagrams';
  return [
    '<picture>',
    `  <source media="(prefers-color-scheme: dark)" srcset="${base}/${law.slug}-${locale}-dark.svg">`,
    `  <img alt="${escapeAttr(entry.title)}" src="${base}/${law.slug}-${locale}-light.svg">`,
    '</picture>',
    '',
    entry.caption,
  ].join('\n');
}

const CHECK = process.argv.includes('--check');
const START = '<!-- CODEX:START -->';
const END = '<!-- CODEX:END -->';
const WARNING = "<!-- Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand. -->";

const COPY = {
  en: {
    indexHead: ['§', 'Law', 'Category', 'The core idea'],
    concept: 'Concept',
    stance: 'Keep in mind',
    mechanism: 'Mechanism',
    counter: 'Counter',
    guideline: 'Guideline',
    example: 'In practice',
    exampleLink: 'account ↗',
    source: 'Source',
    seeAlso: 'See also',
    sourceLink: 'source ↗',
    backToIndex: 'Back to the index',
    bySituation: 'Start from a situation',
    columns: 'Columns',
    byCategory: 'Read by category',
    allLaws: 'All laws',
    lawCount: (n) => `${n} ${n === 1 ? 'law' : 'laws'}`,
    readOnSite: 'Read on the site',
    other: { label: '日本語', locale: 'ja' },
  },
  ja: {
    indexHead: ['§', '法則', 'カテゴリ', '核心'],
    bySituation: '状況から引く',
    columns: 'コラム',
    byCategory: 'カテゴリから読む',
    allLaws: 'すべての法則',
    lawCount: (n) => `${n} 条`,
    readOnSite: 'サイトで読む',
    other: { label: 'English', locale: 'en' },
    concept: '概念',
    stance: '心得',
    mechanism: 'メカニズム',
    counter: '対立概念',
    guideline: '判断の指針',
    example: '実例',
    exampleLink: '記録 ↗',
    source: '出典',
    seeAlso: '関連',
    sourceLink: '原典 ↗',
    backToIndex: '目次に戻る',
  },
};

/* Where things live, relative to the page that links to them. The landing
   page (README.md or translations/ja.md) and the category files sit at
   different depths, so every link is built from here. */
const LANDING = { en: 'README.md', ja: 'translations/ja.md' };
const categoryPath = (locale, tag) => `codex/${locale}/${tag}.md`;

function relative(from, to) {
  const path = posix.relative(posix.dirname(from), to);
  return path.startsWith('.') ? path : `./${path}`;
}

/** A link to a law's article from the page at `from`. Within the same file
 *  it is just the anchor. */
function lawHref(law, locale, from) {
  const target = categoryPath(locale, law.tag);
  const hash = `#${anchor(heading(law, locale))}`;
  return target === from ? hash : `${relative(from, target)}${hash}`;
}

function sitePage(locale, path) {
  return `${SITE_URL}${locale === 'en' ? '' : `/${locale}`}/${path}`;
}

function indexTable(laws, tags, locale, from) {
  const t = COPY[locale];
  const rows = laws.map((law) => {
    const title = heading(law, locale);
    // A pipe anywhere in a cell would end the column early.
    const cell = (text) => text.replace(/\|/g, '\\|');
    const cells = [
      `\`${article(law.number)}\``,
      `[${cell(title)}](${lawHref(law, locale, from)})`,
      `[${cell(tags[law.tag][locale])}](${relative(from, categoryPath(locale, law.tag))})`,
      cell(law[locale].concept),
    ];
    return `| ${cells.join(' | ')} |`;
  });
  return [
    `| ${t.indexHead.join(' | ')} |`,
    `| ${t.indexHead.map(() => '---').join(' | ')} |`,
    ...rows,
  ].join('\n');
}

function entry(law, tags, locale, bySlug, from) {
  const t = COPY[locale];
  const loc = law[locale];
  const stop = locale === 'ja' ? '。' : '.';
  const counter = loc.counter.note
    ? `**${loc.counter.name}** — ${loc.counter.note}${stop}`
    : `**${loc.counter.name}**${stop}`;

  const lines = [
    `## ${heading(law, locale)}`,
    '',
    `\`§ ${article(law.number)}\` · ${tags[law.tag][locale]} · [${COPY[locale].readOnSite} ↗](${sitePage(locale, `laws/${law.slug}/`)})`,
    '',
    `- **${t.concept}:** ${loc.concept}`,
    `- **${t.stance}:** ${loc.stance}`,
    `- **${t.mechanism}:** ${loc.mechanism}`,
    `- **${t.counter}:** ${counter}`,
    `- **${t.guideline}:** ${loc.guideline}`,
    ...(loc.example ? [`- **${t.example}:** ${loc.example} [${t.exampleLink}](${law.example_url})`] : []),
    `- **${t.source}:** ${loc.source} — [${t.sourceLink}](${law.source_url})`,
  ];

  if (law.see_also.length > 0) {
    const refs = law.see_also.map((slug) => {
      const other = bySlug.get(slug);
      return `[${heading(other, locale)}](${lawHref(other, locale, from)})`;
    });
    lines.push(`- **${t.seeAlso}:** ${refs.join(' · ')}`);
  }

  const drawn = figure(law, locale);
  if (drawn) lines.push('', drawn);

  return lines.join('\n');
}

function situationList(situations, bySlug, locale, from) {
  return situations
    .map((situation) => {
      const refs = situation.laws.map((slug) => {
        const law = bySlug.get(slug);
        return `[${heading(law, locale)}](${lawHref(law, locale, from)})`;
      });
      return `- **${situation[locale]}:** ${refs.join(' · ')}`;
    })
    .join('\n');
}

/** Columns are read on the site, where each law has a note on why it comes
 *  next; here they are the title and the order. */
function columnList(collections, bySlug, locale, from) {
  return collections
    .map((column) => {
      const page = sitePage(locale, `columns/${column.key}/`);
      const refs = column.laws.map(({ slug }) => {
        const law = bySlug.get(slug);
        return `[${heading(law, locale)}](${lawHref(law, locale, from)})`;
      });
      return `- **[${column[locale].title}](${page}):** ${refs.join(' → ')}`;
    })
    .join('\n');
}

/** Categories in the order they are declared in laws.yaml, skipping any
 *  that no law uses yet. */
function usedCategories(laws, tags) {
  return Object.keys(tags).filter((tag) => laws.some((law) => law.tag === tag));
}

function categoryList(laws, tags, locale, from) {
  const t = COPY[locale];
  return usedCategories(laws, tags)
    .map((tag) => {
      const n = laws.filter((law) => law.tag === tag).length;
      return `[${tags[tag][locale]}](${relative(from, categoryPath(locale, tag))}) (${t.lawCount(n)})`;
    })
    .join(' · ');
}

function codexSection(laws, tags, situations, collections, locale) {
  const bySlug = new Map(laws.map((l) => [l.slug, l]));
  const t = COPY[locale];
  const from = LANDING[locale];
  return [
    WARNING,
    '',
    ...(situations.length > 0
      ? [`**${t.bySituation}**`, '', situationList(situations, bySlug, locale, from), '']
      : []),
    ...(collections.length > 0
      ? [`**${t.columns}**`, '', columnList(collections, bySlug, locale, from), '']
      : []),
    `**${t.byCategory}**`,
    '',
    categoryList(laws, tags, locale, from),
    '',
    `**${t.allLaws}**`,
    '',
    indexTable(laws, tags, locale, from),
  ].join('\n');
}

/** One category's articles, in full. */
function categoryFile(laws, tags, locale, tag) {
  const bySlug = new Map(laws.map((l) => [l.slug, l]));
  const t = COPY[locale];
  const from = categoryPath(locale, tag);
  const members = laws.filter((law) => law.tag === tag);
  const other = t.other;
  return [
    WARNING,
    '',
    `[${t.backToIndex}](${relative(from, LANDING[locale])}) · [${other.label}](../${other.locale}/${tag}.md)`,
    '',
    `# ${tags[tag][locale]}`,
    '',
    categoryList(laws, tags, locale, from),
    '',
    indexTable(members, tags, locale, from),
    '',
    ...members.flatMap((law) => [entry(law, tags, locale, bySlug, from), '']),
  ]
    .join('\n')
    .trimEnd() + '\n';
}

/** The "laws-56" shield in the header is a fact about the data, so it is kept
 *  in step here rather than remembered by hand. */
function retallyBadge(markdown, count) {
  return markdown.replace(
    /(img\.shields\.io\/badge\/(?:laws|%E6%B3%95%E5%89%87)-)\d+(-)/g,
    `$1${count}$2`
  );
}

function spliceMarkdown(path, section, count) {
  const current = readFileSync(path, 'utf8');
  const from = current.indexOf(START);
  const to = current.indexOf(END);
  if (from === -1 || to === -1 || to < from) {
    throw new Error(`${path}: missing or reversed ${START} / ${END} markers`);
  }
  const next =
    current.slice(0, from + START.length) + '\n\n' + section + '\n\n' + current.slice(to);
  return retallyBadge(next, count);
}

/* Pictures, from data/figures.yaml. A picture is only referenced once
   `npm run fetch:figures` has stored it, so a figure with a source but no file
   falls back to the monogram seal instead of a broken image. */
const { figures } = loadFigures();
const FIGURES_DIR = join(ROOT, 'website', 'public', 'figures');

/** Two letters for the seal: first and last word of a name, or the first two
 *  significant words of a title. */
function monogram(text, isName) {
  const words = text
    .replace(/['’]s\b/g, '')
    .replace(/[&,.'’]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !/^(the|of|a|an|and|jr|to)$/i.test(w));
  const picked = isName ? [words[0], words[words.length - 1]] : words.slice(0, 2);
  if (words.length === 0) return text.trim()[0]?.toUpperCase() ?? '§';
  return [...new Set(picked)].map((w) => w[0].toUpperCase()).join('');
}

/** Width over height of an SVG, from its viewBox or its width/height. A wide
 *  wordmark gets more of the circle than a square symbol does. */
function aspect(file) {
  const tag = readFileSync(file, 'utf8').match(/<svg\b[^>]*>/)?.[0] ?? '';
  const box = tag.match(/viewBox=["']([^"']+)["']/)?.[1].trim().split(/[\s,]+/).map(Number);
  if (box?.length === 4 && box[3] > 0) return box[2] / box[3];
  const w = parseFloat(tag.match(/\swidth=["']([\d.]+)/)?.[1]);
  const h = parseFloat(tag.match(/\sheight=["']([\d.]+)/)?.[1]);
  return w > 0 && h > 0 ? w / h : 1;
}

function figureFor(law) {
  const f = figures.get(law.slug) ?? { kind: 'none' };
  const out = {
    kind: f.kind,
    name: f.name ?? null,
    monogram: f.name && f.kind !== 'scene' ? monogram(f.name, f.kind === 'person') : monogram(law.en.title, false),
    image: null,
    logo: null,
    wide: false,
    credit: null,
  };
  if (f.image && existsSync(join(FIGURES_DIR, `${law.slug}.webp`))) out.image = `/figures/${law.slug}.webp`;
  const logo = ['svg', 'png'].find((ext) => f.logo && existsSync(join(FIGURES_DIR, `${law.slug}.${ext}`)));
  if (logo) {
    out.logo = `/figures/${law.slug}.${logo}`;
    out.wide = logo === 'svg' && aspect(join(FIGURES_DIR, `${law.slug}.svg`)) > 1.6;
  }
  if (out.image || out.logo) {
    out.credit = { author: f.author ?? null, license: f.license, page: f.page ?? null };
  }
  return out;
}

function websiteModule(laws, tags, situations, collections) {
  const payload = {
    tags: Object.entries(tags).map(([key, value]) => ({ key, ...value })),
    situations: situations.map(({ key, en, ja, laws: refs }) => ({ key, en, ja, laws: refs })),
    collections: collections.map(({ key, en, ja, laws: items }) => ({
      key,
      en: { title: en.title, lede: en.lede },
      ja: { title: ja.title, lede: ja.lede },
      laws: items.map(({ slug, en: noteEn, ja: noteJa }) => ({ slug, en: noteEn, ja: noteJa })),
    })),
    laws: laws.map((law) => ({
      slug: law.slug,
      number: law.number,
      tag: law.tag,
      sourceUrl: law.source_url,
      exampleUrl: law.example_url ?? null,
      seeAlso: law.see_also,
      featured: law.featured,
      figure: figureFor(law),
      en: law.en,
      ja: law.ja,
    })),
  };

  return `// Generated from data/laws.yaml by scripts/generate.mjs. Do not edit by hand.

export type Locale = 'en' | 'ja';

export interface Counter {
  name: string;
  note?: string;
}

export interface LawText {
  title: string;
  concept: string;
  /** The one line to keep in mind: an attitude, not a description. */
  stance: string;
  mechanism: string;
  counter: Counter;
  guideline: string;
  /** "In practice": a real, documented case, when one has been found. */
  example?: string;
  source: string;
}

export interface Credit {
  author: string | null;
  license: string;
  page: string | null;
}

/** Who or what the law is pictured by: a portrait, a company mark, or a
 *  monogram seal when there is no free image. */
export interface Figure {
  kind: 'person' | 'scene' | 'company' | 'none';
  name: string | null;
  monogram: string;
  image: string | null;
  logo: string | null;
  /** A wordmark much wider than tall, drawn larger so it stays legible. */
  wide: boolean;
  credit: Credit | null;
}

export interface Law {
  slug: string;
  number: number;
  tag: string;
  sourceUrl: string;
  exampleUrl: string | null;
  seeAlso: string[];
  /** One of the editor's picks, shown at the top of the index. */
  featured: boolean;
  figure: Figure;
  en: LawText;
  ja: LawText;
}

export interface Tag {
  key: string;
  en: string;
  ja: string;
}

export interface Situation {
  key: string;
  en: string;
  ja: string;
  laws: string[];
}

export interface CollectionText {
  title: string;
  lede: string;
}

/** One stop in a column: a law, and a note on why it comes next. */
export interface CollectionItem {
  slug: string;
  en: string;
  ja: string;
}

/** A column: several laws read in an order that tells one story. */
export interface Collection {
  key: string;
  en: CollectionText;
  ja: CollectionText;
  laws: CollectionItem[];
}

export const tags: Tag[] = ${JSON.stringify(payload.tags, null, 2)};

export const situations: Situation[] = ${JSON.stringify(payload.situations, null, 2)};

export const collections: Collection[] = ${JSON.stringify(payload.collections, null, 2)};

export const laws: Law[] = ${JSON.stringify(payload.laws, null, 2)};

export const lawBySlug: ReadonlyMap<string, Law> = new Map(
  laws.map((law) => [law.slug, law])
);
`;
}

const { tags, situations, collections, laws } = requireCodex();

const categoryTargets = ['en', 'ja'].flatMap((locale) =>
  usedCategories(laws, tags).map((tag) => ({
    path: join(ROOT, categoryPath(locale, tag)),
    build: () => categoryFile(laws, tags, locale, tag),
  }))
);

const targets = [
  { path: join(ROOT, 'README.md'), build: () => spliceMarkdown(join(ROOT, 'README.md'), codexSection(laws, tags, situations, collections, 'en'), laws.length) },
  { path: join(ROOT, 'translations', 'ja.md'), build: () => spliceMarkdown(join(ROOT, 'translations', 'ja.md'), codexSection(laws, tags, situations, collections, 'ja'), laws.length) },
  ...categoryTargets,
  { path: join(ROOT, 'website', 'src', 'data', 'laws.ts'), build: () => websiteModule(laws, tags, situations, collections) },
];

/* A category file left behind after its last law moved elsewhere would still
   be served on GitHub with stale text, so it counts as out of date. */
const expected = new Set(targets.map((target) => target.path));
const orphans = ['en', 'ja'].flatMap((locale) => {
  const dir = join(ROOT, 'codex', locale);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => join(dir, name))
    .filter((path) => !expected.has(path));
});

let stale = 0;
for (const target of targets) {
  const next = target.build();
  const rel = target.path.slice(ROOT.length + 1);
  if (CHECK) {
    const current = existsSync(target.path) ? readFileSync(target.path, 'utf8') : null;
    if (current !== next) {
      stale += 1;
      console.error(`stale: ${rel}`);
    }
  } else {
    mkdirSync(join(target.path, '..'), { recursive: true });
    writeFileSync(target.path, next);
    console.log(`wrote: ${rel}`);
  }
}

for (const path of orphans) {
  const rel = path.slice(ROOT.length + 1);
  if (CHECK) {
    stale += 1;
    console.error(`orphan: ${rel} (no law has this category any more)`);
  } else {
    rmSync(path);
    console.log(`removed: ${rel}`);
  }
}

if (CHECK) {
  if (stale > 0) {
    console.error(`\n${stale} generated file(s) are out of date. Run \`npm run generate\` and commit the result.`);
    process.exit(1);
  }
  console.log(`ok: ${targets.length} generated files are up to date`);
}
