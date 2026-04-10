import { Suspense } from 'react';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import SearchFilter from '@/components/public/SearchFilter';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Base de données des plans-séquences',
  description:
    'Parcourez la base de données complète des plans-séquences du cinéma mondial. Recherche, filtres par tags, tri par année ou durée.',
  alternates: { canonical: 'https://plan-sequences.com/plans-sequences' },
};

export default async function PlansSequencesPage() {
  const [films, allTags] = await Promise.all([
    prisma.film.findMany({
      include: { tags: true },
      orderBy: { annee: 'desc' },
    }),
    prisma.tag.findMany({ orderBy: { nom: 'asc' } }),
  ]);

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Base de données</h1>
        <p className="text-white/70 mt-2">Explorez {films.length} plans-séquences du cinéma mondial.</p>
      </header>
      <Suspense fallback={<p className="text-white/50">Chargement…</p>}>
        <SearchFilter films={films} allTags={allTags} />
      </Suspense>
    </div>
  );
}
