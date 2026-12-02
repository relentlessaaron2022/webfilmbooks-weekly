# WEBFILMBOOKS Weekly

A public weekly briefing for creators and small businesses, curated by [Relentless Aaron](https://relentlessaaron.net) for [WEBFILMBOOKS](https://webfilmbooks.com).

The site is a static build. The latest issue is the homepage, older issues live in the archive, and each issue has its own page. An Atom feed is at `/feed.xml`.

Live URL, once GitHub Pages is turned on: <https://relentlessaaron2022.github.io/webfilmbooks-weekly/>

## Add this week's issue

Adding an issue is one Markdown file. House ads, the header, the feed, and the archive update themselves.

1. Copy `src/issues/_template.md` to a new file in that same folder. Name it with the week and the issue number, for example `src/issues/2026-12-07-issue-02.md`. Files that start with `_` are not published, so leave the template where it is.
2. Fill in the front matter at the top:
   - `title` — short, specific, no issue number (the template adds "Issue 02").
   - `issue` — the next whole number.
   - `date` — the day you publish, as `YYYY-MM-DD`. This drives the feed and the sitemap.
   - `checked` — the day you verified the prices and links, written out, such as `December 9, 2026`. Each issue keeps its own date.
   - `weekLabel` — the words readers see, such as `Week of December 7, 2026`.
   - `description` — one sentence. It is the deck under the title, the archive blurb, and the social description.
   - `permalink` — `/issues/YYYY-MM-DD/` using the Monday (or the week) you want in the URL. Do not reuse an old permalink.
3. Write the issue under the front matter, in your own words. Use `##` for a section and `###` for an item. Link each item to the vendor's or product's own public page. If you cannot find that page, leave the link off.
4. Add a label to a heading when it needs one. The label is the class in braces at the end of the line:
   - `{.ended}` — the advertised window has already closed. Say so in the blurb.
   - `{.check}` — the public page was up, but the reader still has to confirm the price, the code, or the rule.
   - `{.live}` — a dated offer that is still inside its advertised window.
   - `{.tip}` — a method, not a coupon.
5. Optional. Put `<!-- ad -->` on its own line where the first house ad should appear. The second house ad always sits at the end of the issue. If you delete that line, both ads stack at the bottom. You do not paste the ads into the Markdown.
6. From the repo root, run `npm install` once, then `npm test`. Fix anything the check reports.
7. Commit the new Markdown file and push to `main`. The GitHub Actions workflow builds the site and deploys it. A new issue does not need a template, a layout, or a feed edit.

Prices and deadlines in an issue are whatever the vendor published. Say that readers should confirm them on the vendor's site. The footer of every issue already carries that warning.

Do not publish anything from a private inbox, a personal discount, or an invite-only offer. Do not use the domain relentlessaaron.com or any email on that domain.

## Change the house ads

Both ads, including their prices and links, live in one file: `src/_data/ads.json`.

- The first object is the card that appears at `<!-- ad -->` (or above the closing card, if you left the marker out).
- The second object is the card at the end of the homepage and of every issue page.
- The clipart card's `url` is `https://webfilmbooks.com` until a dedicated page exists. Change that `url` and nowhere else.
- Keep the copy in this file. Do not hard-code prices in a layout.

The site does not load third-party ad networks or trackers.

## Preview locally

```bash
npm install
npm start
```

The dev server uses the same `/webfilmbooks-weekly/` prefix as GitHub Pages. Open the local URL the terminal prints.

`npm test` builds the site into `_site/` and checks that Issue 1, both ads, the archive, the feed, and the sitemap are present.

## Publish

The workflow is `.github/workflows/pages.yml`. It runs the build on every pull request. On a push to `main`, it also uploads the site to GitHub Pages.

GitHub still has to be told to use that workflow. This repository does not have Pages enabled yet. Someone with admin access needs to do this once:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

After that, a push to `main` publishes <https://relentlessaaron2022.github.io/webfilmbooks-weekly/>. Until that switch is on, the deploy job has nowhere to publish.

## Layout of the repo

| Path | What it is |
| --- | --- |
| `src/issues/` | One Markdown file per week |
| `src/_data/ads.json` | House-ad copy and links |
| `src/_data/site.json` | Title, public URL, phone, and the price disclaimer |
| `src/assets/css/site.css` | All of the design |
| `src/feed.njk` | Atom feed |
| `eleventy.config.js` | Eleventy setup, including the `/webfilmbooks-weekly/` prefix |

The brand colors are black, gold, and red. Fraunces and Outfit are shipped with the site under the SIL Open Font License (`src/assets/fonts/OFL-Fraunces.txt` and `OFL-Outfit.txt`).
