'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import ImageUpload from '@/components/admin/ImageUpload';

const TipTapEditor = dynamic(() => import('@/components/admin/TipTapEditor'), { ssr: false });

export default function EditArticlePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ titre: '', description: '', contenu: '', ogImage: '', published: false });

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    fetch(`/api/admin/articles?id=${id}`).then((r) => r.json()).then((d) => {
      setForm({ titre: d.titre, description: d.description, contenu: d.contenu, ogImage: d.ogImage || '', published: d.published });
      setLoading(false);
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch(`/api/admin/articles?id=${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) router.push('/admin/articles');
    else alert('Erreur');
  };

  if (loading) return <p className="text-gray-500">Chargement…</p>;

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Modifier l'article</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
          <input type="text" required value={form.titre} onChange={(e) => set('titre', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <textarea required rows={2} value={form.description} onChange={(e) => set('description', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Contenu</label>
          <TipTapEditor value={form.contenu} onChange={(html) => set('contenu', html)} /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Image OG</label>
          <ImageUpload value={form.ogImage} onChange={(url) => set('ogImage', url)} /></div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} />
          Publié
        </label>
        <button type="submit" disabled={saving}
          className="bg-gray-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-black disabled:opacity-50">
          {saving ? 'Enregistrement…' : 'Mettre à jour'}
        </button>
      </form>
    </div>
  );
}
