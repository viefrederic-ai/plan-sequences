import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import DataTable from '@/components/admin/DataTable';

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: 'desc' } });
  const rows = articles.map((a) => ({
    id: a.id,
    titre: a.titre,
    published: a.published,
    createdAt: a.createdAt.toISOString(),
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Articles</h1>
        <Link href="/admin/articles/new" className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-black">
          + Nouvel article
        </Link>
      </div>
      <DataTable rows={rows} editBase="/admin/articles" deleteEndpoint="/api/admin/articles" />
    </div>
  );
}
