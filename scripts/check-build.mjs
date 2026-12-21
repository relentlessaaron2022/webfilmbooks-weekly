import { readFileSync, existsSync, readdirSync } from "node:fs";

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

// Latest issue is derived from src/issues filenames (YYYY-MM-DD-issue-NNN.md)
// so a new daily issue never breaks this check.
const issueFiles = readdirSync("src/issues")
  .filter((name) => /^\d{4}-\d{2}-\d{2}-issue-\d+\.md$/.test(name))
  .sort();
assert(issueFiles.length > 0, "No issue files found in src/issues");
const latestFile = issueFiles[issueFiles.length - 1];
const latestMatch = latestFile.match(/^(\d{4}-\d{2}-\d{2})-issue-(\d+)\.md$/);
const latestDate = latestMatch[1];
const latestLabel = `Issue ${String(Number(latestMatch[2])).padStart(3, "0")}`;

const home = read("_site/index.html");
const issue = read("_site/issues/2026-12-16/index.html");
const latestIssue = read(`_site/issues/${latestDate}/index.html`);
const archive = read("_site/issues/index.html");
const about = read("_site/about/index.html");
const services = read("_site/services/index.html");
const feed = read("_site/feed.xml");
const sitemap = read("_site/sitemap.xml");
const robots = read("_site/robots.txt");
const css = read("_site/css/site.css");

for (const html of [home, issue, latestIssue, archive, about, services, feed, sitemap, robots, css]) {
  assert(!html.includes("relentlessaaron.com"), "Forbidden domain appeared in the build");
  assert(!/google-analytics|googletagmanager|facebook\.net\/tr|pixel\.gif/i.test(html), "Tracker found");
}

assert(!home.includes('class="house-ad"'), "House ads should be gone");
assert(!issue.includes('class="house-ad"'), "House ads should be gone from the issue");
assert(home.includes("I did the research so you don"), "Tagline missing");
assert(home.includes("/webfilmbooks-weekly/banner.jpg"), "Banner missing from the home page");
assert(home.includes(latestLabel), `Homepage should feature ${latestLabel}`);
assert(
  home.includes(`href="/webfilmbooks-weekly/issues/${latestDate}/"`),
  "Homepage permalink is wrong"
);
assert(home.includes('href="/webfilmbooks-weekly/services/"'), "Work with Relentless should point at services");
assert(home.includes('class="video-slot"'), "Video slot missing");
assert(!issue.includes("<iframe"), "Issue 001 should not embed a video yet");
assert(!issue.includes("Brought to you by"), "Issue 001 already has an aside, so the footer credit should stay off");

const links = [
  "https://www.youtube.com/live/M2cPmsceWY0",
  "https://elevenlabs.io/",
  "https://www.mvaaff.com/",
  "https://openai.com/",
  "https://www.gmass.co/",
  "https://sudowrite.com/",
  "https://www.midjourney.com/",
  "https://openart.ai/",
  "https://relentlessaaron.net",
];
for (const link of links) {
  assert(issue.includes(link), `Issue 001 is missing ${link}`);
}

assert(issue.includes('rel="canonical" href="https://relentlessaaron2022.github.io/webfilmbooks-weekly/issues/2026-12-16/"'), "Issue canonical URL is wrong");
assert(archive.includes("December 16, 2026"), "Archive is missing issue 001");
assert(archive.includes("Past Editions"), "Archive heading should say Past Editions");
assert(archive.includes("<title>Past Editions — The Newsletter Intel Digest</title>"), "Archive title should say Past Editions");
for (const html of [home, issue, archive, about, services]) {
  assert(!/Past [Ii]ssues/.test(html), "Old archive label still appears in the build");
  assert(html.includes("Past Editions"), "Past Editions label missing from a page");
}
assert(issue.includes('href="/webfilmbooks-weekly/issues/"'), "Issue page should still link to /issues/");
assert(about.includes("no paywall"), "About text missing");
assert(services.includes("$199 ($99 down)"), "Website price missing from services");
assert(services.includes("$97, $249 or $499 per month."), "Clipart price missing from services");
assert(services.includes("https://webfilmbooks.com"), "WEBFILMBOOKS link missing");
assert(services.includes("https://relentlessaaron.net"), "Books link missing");
assert(!issue.includes("$199"), "Prices should not appear in the issue");
assert(!issue.includes("$97"), "Prices should not appear in the issue");
assert(feed.includes("https://relentlessaaron2022.github.io/webfilmbooks-weekly/issues/2026-12-16/"), "Feed entry missing");
assert(
  feed.includes(`https://relentlessaaron2022.github.io/webfilmbooks-weekly/issues/${latestDate}/`),
  "Feed is missing the latest issue"
);
assert(!feed.includes("&amp;lt;"), "Atom feed escaped the HTML twice");
assert(sitemap.includes("/services/"), "Sitemap missing services");
assert(sitemap.includes("/about/"), "Sitemap missing about");
assert(robots.includes("Sitemap:"), "robots.txt missing the sitemap");
assert(existsSync("_site/banner.jpg"), "Banner file missing");
assert(existsSync("_site/favicon.svg"), "Favicon missing");
assert(existsSync("_site/.nojekyll"), ".nojekyll missing");
assert(!existsSync("_site/issues/2026-11-30/index.html"), "Old weekly issue is still published");
assert(css.includes("--navy"), "Digest palette missing");

console.log(`Build checks passed. Latest issue: ${latestLabel} (${latestDate}).`);
