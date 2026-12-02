export default {
  layout: "layouts/issue.njk",
  tags: ["issue"],
  ogType: "article",
  eleventyComputed: {
    seoTitle(data) {
      const number = String(data.issue).padStart(2, "0");
      return `Issue ${number}: ${data.title} — WEBFILMBOOKS Weekly`;
    },
  },
};
