import Link from 'next/link';
import { auth, signOut } from '@/lib/auth';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  // Login page is not wrapped in this layout's nav when no session
  if (!session) return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#f9fafb] text-gray-900 flex">
      <aside className="w-60 bg-white border-r border-gray-200 p-5 flex flex-col">
        <Link href="/admin" className="font-bold text-lg mb-8">
          ● plan-sequences <span className="text-gray-400 font-normal">admin</span>
        </Link>
        <nav className="flex-1 space-y-1 text-sm">
          <Link href="/admin" className="block px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
          <Link href="/admin/films" className="block px-3 py-2 rounded hover:bg-gray-100">Films</Link>
          <Link href="/admin/articles" className="block px-3 py-2 rounded hover:bg-gray-100">Articles</Link>
          <Link href="/admin/blog" className="block px-3 py-2 rounded hover:bg-gray-100">Blog</Link>
          <Link href="/admin/tags" className="block px-3 py-2 rounded hover:bg-gray-100">Tags</Link>
        </nav>
        <form action={async () => { 'use server'; await signOut({ redirectTo: '/admin/login' }); }}>
          <button type="submit" className="mt-6 text-sm text-gray-500 hover:text-gray-900 w-full text-left px-3 py-2">
            ← Déconnexion
          </button>
        </form>
      </aside>
      <main className="flex-1 p-8 overflow-x-auto">{children}</main>
    </div>
  );
}
