# The Newsletter Intel Digest

A free daily brief from [Relentless Aaron](https://relentlessaaron.net). The latest issue is the homepage. Older issues are listed at `/issues/`, newest first. Each issue has its own page. The Atom feed is `/feed.xml`. Services and prices live only at `/services/`.

Live URL, once GitHub Pages is turned on: <https://relentlessaaron2022.github.io/webfilmbooks-weekly/>

There is no paywall and no third-party tracker. Use relentlessaaron.net, never the .com domain.

## Add today's issue

Adding an issue is one Markdown file.

1. Copy `src/issues/_template.md` to `src/issues/YYYY-MM-DD-issue-NNN.md`. Files that start with `_` are not published.
2. Fill in the front matter:
   - `issue` — the next whole number. The site prints it as Issue 001.
   - `date` — the day you publish, as `YYYY-MM-DD`. Use this same date in `permalink: /issues/YYYY-MM-DD/`.
   - `checked` — the day you verified the links, written out.
   - `weekLabel` — the date readers see, such as `December 17, 2026`.
   - `description` — one sentence. It is the archive blurb and the social description.
   - `video` — a public URL for that day's avatar video, or `""` when there isn't one yet. YouTube, Vimeo, or an `.mp4` link. The empty slot stays at the top of the page.
   - `plug` — set this to `aside` when the issue includes a "How I'd use this" note. Leave it off on other days so the page adds one rotating "Brought to you by" line. Never do both. Never put a price in the issue. Prices stay on `/services/`.
3. Write the issue in this order, and skip a section that has nothing worth sharing: Top Picks (3), AI Tools, Books & Publishing, Video & Music, Tech, Business, Sign-off. Link each item to the public source page already in your notes. Keep those links exact. Do not paste a private mail link or a tracking link.
4. Close with his name and a pointer to the books at https://relentlessaaron.net.
5. Run `npm test`.
6. Commit the new file and push to `main`.

Section order, the one-plug rule, and the voice are written up in the daily format notes Relentless sent with the banner.

## Pages

| Page | Path |
| --- | --- |
| Latest issue | `/` |
| Archive | `/issues/` |
| One day | `/issues/YYYY-MM-DD/` |
| About | `/about/` |
| Work with Relentless | `/services/` |
| Feed | `/feed.xml` |

"Work with Relentless" in the header and footer points at `/services/`.

## Preview

```bash
npm install
npm start
```

The dev server uses the same `/webfilmbooks-weekly/` prefix as GitHub Pages.

## Publish

`.github/workflows/pages.yml` builds on pull requests and deploys on pushes to `main`.

GitHub Pages has to be set to **GitHub Actions** once: **Settings → Pages → Build and deployment → Source**. After that, a push to `main` publishes the site.
