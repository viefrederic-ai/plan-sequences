import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import TagBadge from '@/components/public/TagBadge';
import { readingTime } from '@/lib/readingTime';

export const revalidate = 60;

const SITE = 'https://plan-sequences.com';

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = await prisma.article.findUnique({ where: { slug } });
  if (!a || !a.published) return {};
  const url = `${SITE}/articles/${a.slug}`;
  return {
    title: a.titre,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: a.titre,
      description: a.description,
      url,
      type: 'article',
      images: a.ogImage ? [a.ogImage] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { tags: true },
  });
  if (!article || !article.published) notFound();

  const rt = readingTime(article.contenu);
  const url = `${SITE}/articles/${article.slug}`;

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE}/articles` },
      { '@type': 'ListItem', position: 3, name: article.titre, item: url },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto">
      <nav className="text-sm text-white/50 mb-6">
        <Link href="/" className="hover:text-[#e8c547]">Accueil</Link> /{' '}
        <Link href="/articles" className="hover:text-[#e8c547]">Articles</Link> /{' '}
        <span className="text-white/80">{article.titre}</span>
      </nav>
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{article.titre}</h1>
        <p className="text-sm text-white/50 mt-3">
          {new Date(article.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
          {' · '}{rt} min de lecture
        </p>
      </header>
      <div className="prose-cinema" dangerouslySetInnerHTML={{ __html: article.contenu }} />
      {article.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {article.tags.map((t) => <TagBadge key={t.id} tag={t} basePath="/articles" />)}
        </div>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </article>
  );
}
