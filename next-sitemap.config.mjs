/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.SITE_URL || 'https://divinarswahili.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 7000,
  exclude: ['/api/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/*'],
      },
    ],
    additionalSitemaps: [
      'https://divinarswahili.com/sitemap.xml',
    ],
  },
  transform: async (config, path) => {
    // Custom priority based on path
    const priorityMap = {
      '/': 1.0,
      '/how-it-works': 0.8,
      '/pricing': 0.8,
      '/games': 0.8,
      '/contact': 0.7,
      '/about': 0.7,
      '/who-we-serve': 0.7,
      '/reviews': 0.6,
    };

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorityMap[path] || config.priority,
      lastmod: new Date().toISOString(),
    };
  },
};

export default config;