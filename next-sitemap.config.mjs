/** @type {import('next-sitemap').IConfig} */
const siteUrl = (
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.learnswahiliwithdivinar.com"
).replace(/\/+$/, "");

const config = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 7000,
  exclude: ["/api/*", "/privacy-policy", "/terms-of-service"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*"],
      },
    ],
  },
  transform: async (_config, path) => {
    const priorityMap = {
      "/": 1.0,
      "/how-it-works": 0.8,
      "/pricing": 0.8,
      "/games": 0.8,
      "/swahili-lessons-for-kids": 0.8,
      "/swahili-lessons-for-expats": 0.8,
      "/group-swahili-lessons": 0.75,
      "/swahili-translation-services": 0.75,
      "/who-we-serve": 0.7,
      "/about": 0.7,
      "/contact": 0.7,
      "/reviews": 0.6,
    };

    return {
      loc: path,
      changefreq:
        path === "/privacy-policy" || path === "/terms-of-service"
          ? "yearly"
          : "weekly",
      priority: priorityMap[path] ?? 0.7,
      // Keep lastmod deterministic (e.g. build date or static release date) instead of per-build timestamps
      lastmod: process.env.BUILD_DATE || "2026-12-23",
    };
  },
};

export default config;
