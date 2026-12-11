/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://ramiro-blog-two.vercel.app",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
}
