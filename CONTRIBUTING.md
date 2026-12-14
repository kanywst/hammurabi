# Contributing to Hammurabi

Corrections are the most valuable thing you can send. A law credited to the wrong person, a source that turns out to be a blog post quoting the real source, a guideline that does not survive contact with a real on-call rotation — those are the defects that matter here, and they are worth an issue on their own.

## The one rule

**`data/laws.yaml` and `data/figures.yaml` are the only content files you edit.**

`README.md`, `translations/ja.md`, the article files under `codex/` and `website/src/data/laws.ts` are generated from them. CI regenerates them and fails if what you committed differs, so editing them by hand cannot merge.

```bash
npm install
npm run validate      # structural checks on data/laws.yaml
npm run generate      # rewrite every generated file
npm run check:links   # verify every source URL still resolves
```

If you change a diagram under `website/src/components/diagrams/`, the figures in
the markdown are extracted from the built site, so they need rebuilding too:

```bash
npm --prefix website run build
npm run generate:diagrams     # re-cut assets/diagrams from the built pages
npm run generate              # splice the new figures into the markdown
```

CI checks this, so a diagram change cannot land without the markdown's copy of
it following.

Run `npm run generate` before you commit, and commit its output alongside your data change.

## What belongs in the codex

A law earns a place if it meets all four:

1. **It is a recurring force, not a preference.** Something that keeps happening to systems, teams or decisions whether or not anyone believes in it. "Use tabs" is a preference. Conway's Law is a force.
2. **It has a real origin.** A named paper, book, letter, RFC or talk. Folklore is allowed (Eagleson's Law is folklore) but it must be labelled as folklore rather than dressed up with a fake citation.
3. **It has a genuine counter-force.** Not a restatement of the law and not a caveat — a different principle that pushes the other way, and that a reasonable engineer would sometimes follow instead. If you cannot name one, the entry is probably a slogan rather than a law.
4. **It survives the "so what" test.** The guideline has to tell somebody what to do differently on Monday.

A law does *not* earn a place just because it is famous. If Hammurabi cannot say something the entry's own source does not, leave it out.

## Adding a law

Append to the end of `laws:` in `data/laws.yaml`. Never insert into the middle — `§` numbers are assigned in file order, and inserting renumbers everything after it.

```yaml
  - slug: some-law
    tag: systems
    source_url: https://doi.org/10.1145/…
    see_also:
      - conways-law
    en:
      title: Some Law
      concept: One line. What force is this?
      stance: The one line to keep in mind
      mechanism: |-
        Why it happens. Usually a fact about people or about systems, not about software.
      counter:
        name: The Counter-Force
        note: optional gloss on when the counter wins
      guideline: |-
        What to do on Monday, in the imperative.
      source: |-
        Author, *Work* (Venue, Year) — what this source is cited for.
    ja:
      title: 何々の法則
      # …the same six fields
```

Notes on the fields:

- **`stance`** answers "so what should I keep in mind?" in one line: an attitude the reader can carry into the next decision, not a description of the law. The concept says what happens; the stance says how to stand toward it; the guideline says what to do on Monday. No full stop at the end, at most 80 characters in English and 32 in Japanese. `npm run validate` enforces the shape, not the quality, so read it aloud: if it only restates the concept, rewrite it.
- **`slug`** is permanent. It is the article's URL on the website (`/laws/<slug>/`) and its identity in `see_also`. Once it has shipped it must not change, even if the title does.
- **`tag`** must already exist under `tags:` at the top of the file. Adding a category is fine, but a category with one member is usually a sign the law belongs in an existing one.
- **`source_url`** must be `https` and should point at the primary source: the DOI, the RFC, the author's own page, the publisher's record. Not a summary, not a Medium post. Where the primary source is offline or paywalled, an encyclopedia entry that cites it properly is acceptable.
- **`see_also`** must be reciprocated. If A lists B, B lists A — `npm run validate` warns when it is not.
- **`ja`** is required. A law that only exists in one language leaves the two codices asserting different things, which is exactly the drift this repository is built to prevent. If you cannot write the Japanese, say so in the pull request and it can be filled in for you.

- **`example_url`** with an `example` in both `en` and `ja`: one real, documented case where the law played out (a public postmortem, an official report, the company's own write-up), in two or three sentences. Not a hypothetical. The link goes to the account itself, and the text says only what that account says. Optional, but all-or-nothing: `npm run validate` fails on a link without both texts or a text without a link.
- **`featured: true`** puts a law in the "Editor's picks" at the top of the site. It is the maintainer's call; leave it out of contributed entries.
- **`situations`** (top of the file) are the "start from a situation" entry points: a label in each locale and the laws worth reading for it. When a new law answers a situation that is already listed, add its slug there.

Long values use YAML's `|-` block form. Do not hard-wrap prose; one paragraph is one line.

## Picturing a law

Every law has an entry in `data/figures.yaml`, and `npm run validate` fails without one. It decides the round picture shown next to the law on the website:

- **`kind: person`**: the originator. Give `name`, and `image` if a freely licensed photo exists.
- **`kind: scene`**: no free photo of the originator exists, so a freely licensed picture of what the law is about (the cobra for the Cobra Effect). `name` describes it.
- **`kind: company`**: the practice comes from an organisation. `logo` is its current official mark, in its own colours. When the file is a wide lockup, `viewbox` crops an SVG to the symbol.
- **`kind: none`**: no single originator. The site draws a seal from the title.

Without an image or logo, the site draws a monogram seal in the law's category colour, so a missing picture never looks broken.

Photos and scenes must be freely licensed: public domain, CC0, CC BY or CC BY-SA. No fair-use, NC or ND files, even if Wikipedia shows them. Company marks are trademarks shown only to say where a practice comes from; take the mark from Wikimedia Commons where it is there as a public-domain text logo, otherwise from the company's own published assets, and say which in `license`. Record `license`, `author` and `page` (the file's description page); the article prints them under its source. Wikimedia Commons is the usual place to look. Check the licence on the file page itself, not on the article that embeds it.

```yaml
  - slug: some-law
    kind: person
    name: "Jane Doe"
    image: "https://upload.wikimedia.org/wikipedia/commons/…/Jane_Doe.jpg"
    license: "CC BY-SA 4.0"
    author: "Photographer Name"
    page: "https://commons.wikimedia.org/wiki/File:Jane_Doe.jpg"
    focus: { x: 0.5, y: 0.3, zoom: 1.5 }   # optional: face centre and zoom
```

Images are not hot-linked. Fetch them, look at the result, and commit what lands in `website/public/figures/`:

```bash
npm --prefix website install    # the fetch uses the site's image library
npm run fetch:figures           # download and process anything new
npm run fetch:figures -- some-law   # reprocess one, e.g. after changing focus
npm run generate
```

Originals are cached in `.cache/figures/` (ignored by git), so adjusting a `focus` does not download again.

## Correcting a source

Open an issue or a pull request that says what the current citation claims, what the source actually says, and where you checked. Attribution fixes are merged fast and do not need to be bundled with anything else.

## Translations

The site and the codex ship in English and Japanese. A new language means adding a locale to `data/laws.yaml`, `scripts/lib/codex.mjs`, `website/src/translations/index.ts` and a route under `website/src/app/`. That is a real amount of work — open an issue first so it does not get half-done.

## Style

- Guidelines are instructions. "Cap concurrent requests", not "it can be helpful to cap concurrent requests".
- These are heuristics, not laws of nature. An entry that forgets that will get flagged in review.
- No em-dash-free rewriting of someone else's entry for taste alone. Substance changes only.
- Commit messages follow conventional commits: `feat(codex): add …`, `fix(source): …`, `docs: …`.

## Code of conduct

By participating you agree to the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Licensing

Content contributions are licensed under [CC BY-SA 4.0](./LICENSE); code contributions under [MIT](./website/LICENSE). By opening a pull request you agree to license your contribution under those terms.
