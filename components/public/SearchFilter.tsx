'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import FilmCard from './FilmCard';

type Film = {
  id: number;
  slug: string;
  titre: string;
  realisateur: string;
  annee: number;
  duree_secondes: number;
  descriptionCourte: string;
  youtubeId?: string | null;
  ogImage?: string | null;
  tags: { id: number; nom: string; slug: string }[];
};

type Props = { films: Film[]; allTags: { id: number; nom: string; slug: string }[] };
type Sort = 'annee-desc' | 'annee-asc' | 'duree-desc' | 'duree-asc';

export default function SearchFilter({ films, allTags }: Props) {
  const params = useSearchParams();
  const initialTag = params.get('tag');
  const [q, setQ] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTag ? [initialTag] : []);
  const [sort, setSort] = useState<Sort>('annee-desc');

  useEffect(() => {
    const t = params.get('tag');
    if (t && !selectedTags.includes(t)) setSelectedTags([t]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const toggleTag = (slug: string) => {
    setSelectedTags((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  };

  const filtered = useMemo(() => {
    let list = films;
    if (q.trim()) {
      const needle = q.toLowerCase();
      list = list.filter(
        (f) => f.titre.toLowerCase().includes(needle) || f.realisateur.toLowerCase().includes(needle),
      );
    }
    if (selectedTags.length) {
      list = list.filter((f) => selectedTags.every((t) => f.tags.some((ft) => ft.slug === t)));
    }
    const sorted = [...list];
    switch (sort) {
      case 'annee-asc': sorted.sort((a, b) => a.annee - b.annee); break;
      case 'annee-desc': sorted.sort((a, b) => b.annee - a.annee); break;
      case 'duree-asc': sorted.sort((a, b) => a.duree_secondes - b.duree_secondes); break;
      case 'duree-desc': sorted.sort((a, b) => b.duree_secondes - a.duree_secondes); break;
    }
    return sorted;
  }, [films, q, selectedTags, sort]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="search"
            placeholder="Rechercher un titre ou un réalisateur…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-lg pl-10 pr-4 py-2.5 text-[14px] text-[#f7f8f8] placeholder:text-[#666] focus:outline-none focus:border-[rgba(232,197,71,0.4)] transition-colors"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 text-[14px] text-[#a0a0a0] focus:outline-none focus:border-[rgba(232,197,71,0.4)] transition-colors"
        >
          <option value="annee-desc">Année ↓</option>
          <option value="annee-asc">Année ↑</option>
          <option value="duree-desc">Durée ↓</option>
          <option value="duree-asc">Durée ↑</option>
        </select>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {allTags.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => toggleTag(t.slug)}
              className={`text-[11px] font-medium tracking-wide px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
                selectedTags.includes(t.slug)
                  ? 'bg-[#e8c547] text-[#050505] border-[#e8c547]'
                  : 'border-[rgba(255,255,255,0.08)] text-[#a0a0a0] hover:border-[rgba(232,197,71,0.3)] hover:text-[#e8c547]'
              }`}
            >
              {t.nom}
            </button>
          ))}
        </div>
      )}

      {/* Count */}
      <p className="text-[13px] text-[#666] mb-6">
        {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((f) => <FilmCard key={f.id} film={f} />)}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-[#666] py-16 text-sm">Aucun résultat.</p>
      )}
    </div>
  );
}
