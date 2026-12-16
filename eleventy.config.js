import markdownIt from "markdown-it";
import markdownItAttrs from "markdown-it-attrs";
import pluginRss from "@11ty/eleventy-plugin-rss";
import { readFileSync, writeFileSync } from "node:fs";

const site = JSON.parse(
  readFileSync(new URL("./src/_data/site.json", import.meta.url), "utf8")
);

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.ignores.add("src/issues/_*.md");

  eleventyConfig.addPassthroughCopy({ "src/assets/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/banner.jpg": "banner.jpg" });

  eleventyConfig.addCollection("issues", (api) => {
    return api.getFilteredByTag("issue").sort((a, b) => b.date - a.date);
  });

  const md = markdownIt({
    html: true,
    linkify: false,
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

  eleventyConfig.addFilter("padIssue", (value) => {
    return String(value).padStart(3, "0");
  });

  eleventyConfig.addFilter("embedUrl", (value) => {
    const url = String(value || "").trim();
    if (!url) return "";
    const youtube = url.match(
      /(?:youtube\.com\/(?:watch\?v=|live\/|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/
    );
    if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;
    const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
    return url;
  });

  eleventyConfig.addFilter("isFileVideo", (value) => {
    return /\.(mp4|webm)(\?.*)?$/i.test(String(value || ""));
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
