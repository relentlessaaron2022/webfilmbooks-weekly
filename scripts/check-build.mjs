import { readFileSync, existsSync } from "node:fs";

function read(path) {
  if (!existsSync(path)) {
    console.error(`Missing ${path}`);
    process.exit(1);
  }
  return readFileSync(path, "utf8");
}

function assert(condition, message) {
  if (!condition) {
    console.error(message);
    process.exit(1);
  }
}

const home = read("_site/index.html");
const issue = read("_site/issues/2026-11-30/index.html");
const archive = read("_site/archive/index.html");
const feed = read("_site/feed.xml");
const sitemap = read("_site/sitemap.xml");
const robots = read("_site/robots.txt");
const css = read("_site/css/site.css");

for (const html of [home, issue, archive, feed, sitemap, robots, css]) {
  assert(!html.includes("relentlessaaron.com"), "Forbidden domain appeared in the build");
}

function adCount(html) {
  return (html.match(/class="house-ad"/g) || []).length;
}

assert(adCount(home) === 2, `Homepage should show 2 house ads, found ${adCount(home)}`);
assert(adCount(issue) === 2, `Issue page should show 2 house ads, found ${adCount(issue)}`);
assert(adCount(archive) === 0, "Archive should not carry house ads");

for (const html of [home, issue]) {
  assert(html.includes("Clipart, done for you"), "Clipart ad missing");
  assert(html.includes("$97, $249, or $499 a month."), "Clipart price missing");
  assert(html.includes("A website with a person behind it"), "Website-design ad missing");
  assert(html.includes("Packages from $199 ($99 down)"), "Website-design price missing");
  assert(html.includes("https://webfilmbooks.com"), "House ad link missing");
}

const latestTitle = archive.match(/class="issue-list-title">([^<]+)</)?.[1];
const latestDek = archive.match(/class="issue-list-dek">([^<]+)</)?.[1];
assert(latestTitle, "Archive has no issue title");
assert(latestDek, "Archive has no issue description");
assert(home.includes(latestTitle), "Homepage is not showing the newest issue");
assert(home.includes(`<title>`) && home.includes(latestTitle), "Homepage title is not the newest issue");
assert(
  home.includes(`<meta name="description" content="${latestDek}">`),
  "Homepage description is not the newest issue"
);
assert(
  /href="\/webfilmbooks-weekly\/issues\/\d{4}-\d{2}-\d{2}\/"/.test(home),
  "Homepage issue link is missing the project prefix"
);
assert(home.includes("Permanent page for this issue"), "Homepage is missing the issue permalink");
assert(home.includes("checked "), "Homepage is missing a checked date");

assert(issue.includes("Hold the frame"), "Issue 1 title missing");
assert(issue.includes("class=\"ended\""), "Ended label missing from issue 1");
assert(issue.includes("Issue 01"), "Issue 1 number missing");
assert(issue.includes("checked December 2, 2026"), "Issue 1 checked date missing");
assert(
  issue.includes('rel="canonical" href="https://relentlessaaron2022.github.io/webfilmbooks-weekly/issues/2026-11-30/"'),
  "Issue canonical URL is wrong"
);
assert(!issue.includes('href="http://BlackNews.com"') && !issue.includes("http://blacknews.com"), "Bare domain was auto-linked");
assert(!issue.includes(">BlackNews.com</a>"), "BlackNews.com should stay plain text");

assert(home.includes("og:image"), "Social image tag missing");
assert(home.includes('rel="alternate" type="application/atom+xml"'), "Feed autodiscovery missing");
assert(home.includes('href="/webfilmbooks-weekly/css/site.css"'), "Stylesheet is missing the project prefix");
assert(archive.includes("Hold the frame"), "Archive is missing issue 1");
assert(feed.includes("<feed"), "Atom feed missing");
assert(!feed.includes("&amp;lt;"), "Atom feed escaped the HTML twice");
assert(!feed.includes("<!-- ad -->"), "Ad marker leaked into the feed");
assert(feed.includes("https://relentlessaaron2022.github.io/webfilmbooks-weekly/issues/2026-11-30/"), "Feed entry URL missing");
assert(sitemap.includes("/issues/2026-11-30/"), "Sitemap missing the issue");
assert(robots.includes("Sitemap:"), "robots.txt missing the sitemap");
assert(existsSync("_site/og.png"), "Social image file missing");
assert(existsSync("_site/favicon.svg"), "Favicon missing");
assert(existsSync("_site/.nojekyll"), ".nojekyll missing");
assert(css.includes("Fraunces"), "Stylesheet missing the brand type");

const clipartAt = issue.indexOf("Clipart, done for you");
const designAt = issue.indexOf("A website with a person behind it");
assert(clipartAt > 0 && designAt > clipartAt, "Website-design ad should follow the clipart ad");

console.log("Build checks passed.");
