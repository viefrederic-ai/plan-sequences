import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import FilmCard from '@/components/public/FilmCard';
import ArticleCard from '@/components/public/ArticleCard';
import BlogCard from '@/components/public/BlogCard';

export const revalidate = 60;

export default async function HomePage() {
  const [films, articles, posts] = await Promise.all([
    prisma.film.findMany({ orderBy: { createdAt: 'desc' }, take: 6 }),
    prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' }, take: 3 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' }, take: 3 }),
  ]);

  return (
    <div className="space-y-28">
      {/* ── Hero ── */}
      <section className="text-center pt-10 pb-4">
        <p className="caption-mono mb-6">Base de données cinéphile</p>
        <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[1.0]">
          La mémoire des{' '}
          <span className="text-[#e8c547]">plans-séquences</span>
        </h1>
        <p className="text-[17px] text-[#a0a0a0] mt-7 max-w-xl mx-auto leading-relaxed tracking-tight">
          Une base de données consacrée aux plans-séquences les plus marquants
          du cinéma mondial. Analyses, vidéos et chroniques.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/plans-sequences"
            className="inline-flex items-center gap-2 bg-[#e8c547] text-[#050505] text-[14px] font-medium px-6 py-3 rounded-full hover:bg-[#f5d76e] transition-colors"
          >
            Explorer la base
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </Link>
          <Link
            href="/articles"
            className="inline-flex items-center text-[14px] font-medium text-[#a0a0a0] px-5 py-3 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] hover:border-[rgba(255,255,255,0.15)] hover:text-[#f7f8f8] transition-all"
          >
            Lire les articles
          </Link>
        </div>
      </section>

      {/* ── Derniers films ── */}
      <section>
        <div className="flex justify-between items-baseline mb-8">
          <h2 className="text-[22px] font-medium tracking-[-0.025em]">Derniers plans-séquences</h2>
          <Link href="/plans-sequences" className="text-[13px] text-[#e8c547] hover:text-[#f5d76e] transition-colors">
            Tout voir →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {films.map((f) => <FilmCard key={f.id} film={f} />)}
        </div>
        {films.length === 0 && (
          <p className="text-[#666] text-center py-16 text-sm">Aucun film ajouté pour le moment.</p>
        )}
      </section>

      {/* ── Articles ── */}
      {articles.length > 0 && (
        <section>
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-[22px] font-medium tracking-[-0.025em]">Derniers articles</h2>
            <Link href="/articles" className="text-[13px] text-[#e8c547] hover:text-[#f5d76e] transition-colors">
              Tout voir →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
          </div>
        </section>
      )}

      {/* ── Blog ── */}
      {posts.length > 0 && (
        <section>
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-[22px] font-medium tracking-[-0.025em]">Chroniques</h2>
            <Link href="/blog" className="text-[13px] text-[#e8c547] hover:text-[#f5d76e] transition-colors">
              Tout voir →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {posts.map((p) => <BlogCard key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
