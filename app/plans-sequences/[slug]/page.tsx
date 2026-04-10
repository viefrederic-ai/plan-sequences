import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import YouTubeEmbed from '@/components/public/YouTubeEmbed';
import TagBadge from '@/components/public/TagBadge';

export const revalidate = 60;

const SITE = 'https://plan-sequences.com';

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const film = await prisma.film.findUnique({ where: { slug } });
  if (!film) return {};
  const title = `${film.titre} (${film.annee}) — Plan-séquence`;
  const url = `${SITE}/plans-sequences/${film.slug}`;
  const image = film.ogImage || (film.youtubeId ? `https://i.ytimg.com/vi/${film.youtubeId}/maxresdefault.jpg` : undefined);
  return {
    title,
    description: film.descriptionCourte,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: film.descriptionCourte,
      url,
      type: film.youtubeId ? 'video.other' : 'article',
      images: image ? [image] : undefined,
    },
  };
}

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  return `${m}m ${(s % 60).toString().padStart(2, '0')}s`;
}

export default async function FilmPage({ params }: Params) {
  const { slug } = await params;
  const film = await prisma.film.findUnique({
    where: { slug },
    include: { tags: true },
  });
  if (!film) notFound();

  const url = `${SITE}/plans-sequences/${film.slug}`;
  const videoJsonLd = film.youtubeId
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: film.titre,
        description: film.descriptionCourte,
        embedUrl: `https://www.youtube-nocookie.com/embed/${film.youtubeId}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${film.youtubeId}/maxresdefault.jpg`,
        uploadDate: film.createdAt.toISOString(),
      }
    : null;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Plans-séquences', item: `${SITE}/plans-sequences` },
      { '@type': 'ListItem', position: 3, name: film.titre, item: url },
    ],
  };

  return (
    <article className="max-w-4xl mx-auto">
      <nav className="text-sm text-white/50 mb-6">
        <Link href="/" className="hover:text-[#e8c547]">Accueil</Link>
        {' / '}
        <Link href="/plans-sequences" className="hover:text-[#e8c547]">Plans-séquences</Link>
        {' / '}
        <span className="text-white/80">{film.titre}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          {film.titre} <span className="text-white/50 font-normal">({film.annee})</span>
        </h1>
        {film.titreOriginal && film.titreOriginal !== film.titre && (
          <p className="text-white/60 italic mt-1">{film.titreOriginal}</p>
        )}
        <div className="flex flex-wrap gap-4 text-sm text-white/70 mt-4">
          <span><b>Réalisateur :</b> {film.realisateur}</span>
          <span><b>Pays :</b> {film.pays}</span>
          <span><b>Durée du plan :</b> <span className="text-[#e8c547]">{formatDuration(film.duree_secondes)}</span></span>
        </div>
      </header>

      {film.youtubeId && (
        <div className="mb-8">
          <YouTubeEmbed youtubeId={film.youtubeId} title={`${film.titre} — plan-séquence`} />
        </div>
      )}

      <p className="text-lg text-white/80 leading-relaxed mb-6">{film.descriptionCourte}</p>

      <div className="prose-cinema" dangerouslySetInnerHTML={{ __html: film.descriptionLongue }} />

      {film.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {film.tags.map((t) => <TagBadge key={t.id} tag={t} />)}
        </div>
      )}

      {videoJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </article>
  );
}
