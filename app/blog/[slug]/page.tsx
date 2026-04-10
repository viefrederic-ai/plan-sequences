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
  const p = await prisma.blogPost.findUnique({ where: { slug } });
  if (!p || !p.published) return {};
  const url = `${SITE}/blog/${p.slug}`;
  return {
    title: p.titre,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: p.titre,
      description: p.description,
      url,
      type: 'article',
      images: p.ogImage ? [p.ogImage] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: { tags: true },
  });
  if (!post || !post.published) notFound();

  const rt = readingTime(post.contenu);
  const url = `${SITE}/blog/${post.slug}`;

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.titre, item: url },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto">
      <nav className="text-sm text-white/50 mb-6">
        <Link href="/" className="hover:text-[#e8c547]">Accueil</Link> /{' '}
        <Link href="/blog" className="hover:text-[#e8c547]">Blog</Link> /{' '}
        <span className="text-white/80">{post.titre}</span>
      </nav>
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">{post.titre}</h1>
        <p className="text-sm text-white/50 mt-3">
          {new Date(post.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
          {' · '}{rt} min de lecture
        </p>
      </header>
      <div className="prose-cinema" dangerouslySetInnerHTML={{ __html: post.contenu }} />
      {post.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((t) => <TagBadge key={t.id} tag={t} basePath="/blog" />)}
        </div>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </article>
  );
}
