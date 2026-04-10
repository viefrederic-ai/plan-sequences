import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import DataTable from '@/components/admin/DataTable';

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
  const rows = posts.map((p) => ({
    id: p.id,
    titre: p.titre,
    published: p.published,
    createdAt: p.createdAt.toISOString(),
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Blog</h1>
        <Link href="/admin/blog/new" className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-black">
          + Nouveau post
        </Link>
      </div>
      <DataTable rows={rows} editBase="/admin/blog" deleteEndpoint="/api/admin/blog" />
    </div>
  );
}
