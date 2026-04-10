import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const [films, articles, posts, tags, lastFilms] = await Promise.all([
    prisma.film.count(),
    prisma.article.count(),
    prisma.blogPost.count(),
    prisma.tag.count(),
    prisma.film.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  const stats = [
    { label: 'Films', value: films, href: '/admin/films' },
    { label: 'Articles', value: articles, href: '/admin/articles' },
    { label: 'Blog', value: posts, href: '/admin/blog' },
    { label: 'Tags', value: tags, href: '/admin/tags' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}
            className="bg-white border border-gray-200 rounded-lg p-5 hover:border-gray-900 transition">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="text-3xl font-bold mt-1">{s.value}</p>
          </Link>
        ))}
      </div>
      <h2 className="text-lg font-semibold mb-3">Derniers films ajoutés</h2>
      <ul className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {lastFilms.map((f) => (
          <li key={f.id} className="px-4 py-3 flex justify-between">
            <span>{f.titre} <span className="text-gray-500">({f.annee})</span></span>
            <Link href={`/admin/films/${f.id}/edit`} className="text-blue-600 text-sm hover:underline">Éditer</Link>
          </li>
        ))}
        {lastFilms.length === 0 && <li className="px-4 py-6 text-gray-500 text-sm">Aucun film.</li>}
      </ul>
    </div>
  );
}
