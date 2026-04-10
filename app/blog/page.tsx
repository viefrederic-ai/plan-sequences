import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import BlogCard from '@/components/public/BlogCard';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Actualités, coups de cœur et chroniques courtes autour des plans-séquences.',
  alternates: { canonical: 'https://plan-sequences.com/blog' },
};

export default async function BlogListPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  });
  return (
    <div>
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Blog</h1>
        <p className="text-white/70 mt-2">Chroniques courtes, actualités et coups de cœur.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => <BlogCard key={p.id} post={p} />)}
        {posts.length === 0 && <p className="text-white/50">Aucun post pour le moment.</p>}
      </div>
    </div>
  );
}
