export default {
  eleventyComputed: {
    seoTitle(data) {
      const latest = data.collections?.issues?.[0];
      if (!latest) return data.site.title;
      const number = String(latest.data.issue).padStart(3, "0");
      return `Issue ${number} — ${data.site.title}`;
    },
    description(data) {
      const latest = data.collections?.issues?.[0];
      return latest?.data.description || data.site.description;
    },
  },
};
