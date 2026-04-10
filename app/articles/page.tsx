import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import ArticleCard from '@/components/public/ArticleCard';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Analyses cinéphiles approfondies sur les plans-séquences du cinéma mondial.',
  alternates: { canonical: 'https://plan-sequences.com/articles' },
};

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  });
  return (
    <div>
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Articles</h1>
        <p className="text-white/70 mt-2">Analyses cinéphiles approfondies.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
        {articles.length === 0 && <p className="text-white/50">Aucun article publié pour le moment.</p>}
      </div>
    </div>
  );
}
