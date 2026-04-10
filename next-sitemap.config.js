/** @type {import('next-sitemap').IConfig} */
const { PrismaClient } = require('@prisma/client');

module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://plan-sequences.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: '/admin' },
    ],
  },
  additionalPaths: async () => {
    const prisma = new PrismaClient();
    try {
      const [films, articles, posts] = await Promise.all([
        prisma.film.findMany({ select: { slug: true, updatedAt: true } }),
        prisma.article.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
        prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      ]);
      return [
        ...films.map((f) => ({ loc: `/plans-sequences/${f.slug}`, lastmod: f.updatedAt.toISOString() })),
        ...articles.map((a) => ({ loc: `/articles/${a.slug}`, lastmod: a.updatedAt.toISOString() })),
        ...posts.map((p) => ({ loc: `/blog/${p.slug}`, lastmod: p.updatedAt.toISOString() })),
      ];
    } finally {
      await prisma.$disconnect();
    }
  },
};
