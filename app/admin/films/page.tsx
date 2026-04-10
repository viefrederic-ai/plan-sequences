import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import DataTable from '@/components/admin/DataTable';

export default async function AdminFilmsPage() {
  const films = await prisma.film.findMany({ orderBy: { createdAt: 'desc' } });
  const rows = films.map((f) => ({
    id: f.id,
    titre: `${f.titre} (${f.annee})`,
    createdAt: f.createdAt.toISOString(),
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Films</h1>
        <Link href="/admin/films/new" className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-black">
          + Nouveau film
        </Link>
      </div>
      <DataTable rows={rows} editBase="/admin/films" deleteEndpoint="/api/admin/films" />
    </div>
  );
}
