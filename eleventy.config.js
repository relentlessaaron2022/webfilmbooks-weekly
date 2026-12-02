import markdownIt from "markdown-it";
import markdownItAttrs from "markdown-it-attrs";
import pluginRss from "@11ty/eleventy-plugin-rss";
import { readFileSync, writeFileSync } from "node:fs";

const site = JSON.parse(
  readFileSync(new URL("./src/_data/site.json", import.meta.url), "utf8")
);

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.ignores.add("src/issues/_template.md");

  eleventyConfig.addPassthroughCopy({ "src/assets/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/og.png": "og.png" });

  eleventyConfig.addCollection("issues", (api) => {
    return api.getFilteredByTag("issue").sort((a, b) => b.date - a.date);
  });

  const md = markdownIt({
    html: true,
    linkify: true,
    typographer: true,
  }).use(markdownItAttrs);

  const defaultLinkOpen =
    md.renderer.rules.link_open ||
    function (tokens, idx, options, env, self) {
      return self.renderToken(tokens, idx, options);
    };

  md.renderer.rules.link_open = function (tokens, idx, options, env, self) {
    const href = tokens[idx].attrGet("href") || "";
    if (/^https?:\/\//i.test(href)) {
      tokens[idx].attrSet("target", "_blank");
      tokens[idx].attrSet("rel", "noopener noreferrer");
    }
    return defaultLinkOpen(tokens, idx, options, env, self);
  };

  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addFilter("splitAtAd", (html) => {
    const marker = "<!-- ad -->";
    const source = html || "";
    const idx = source.indexOf(marker);
    if (idx === -1) {
      return { before: source, after: "" };
    }
    const before = source.slice(0, idx).replace(/<p>\s*$/i, "");
    const after = source.slice(idx + marker.length).replace(/^\s*<\/p>/i, "");
    return { before, after };
  });

  eleventyConfig.addFilter("padIssue", (value) => {
    return String(value).padStart(2, "0");
  });

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value ?? ""));

  eleventyConfig.addFilter("xmlEscape", (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
  );

  eleventyConfig.on("eleventy.after", ({ dir }) => {
    writeFileSync(`${dir.output}/.nojekyll`, "");
  });

  return {
    pathPrefix: site.pathPrefix,
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
  };
}
