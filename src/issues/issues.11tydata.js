export default {
  layout: "layouts/issue.njk",
  tags: ["issue"],
  ogType: "article",
  eleventyComputed: {
    seoTitle(data) {
      const number = String(data.issue).padStart(3, "0");
      return `Issue ${number} — ${data.site.title}`;
    },
  },
};
