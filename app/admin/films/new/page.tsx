'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/components/admin/ImageUpload';

export default function NewFilmPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    titre: '', titreOriginal: '', realisateur: '', annee: new Date().getFullYear(),
    pays: '', duree_secondes: 0, descriptionCourte: '', descriptionLongue: '',
    youtubeId: '', ogImage: '', tagIds: [] as number[],
  });

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch('/api/admin/films', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) router.push('/admin/films');
    else alert('Erreur lors de la création');
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Nouveau film</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Titre *" value={form.titre} onChange={(v) => set('titre', v)} required />
        <Field label="Titre original" value={form.titreOriginal} onChange={(v) => set('titreOriginal', v)} />
        <Field label="Réalisateur *" value={form.realisateur} onChange={(v) => set('realisateur', v)} required />
        <div className="grid grid-cols-3 gap-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Année *</label>
            <input type="number" required value={form.annee} onChange={(e) => set('annee', +e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
          <Field label="Pays *" value={form.pays} onChange={(v) => set('pays', v)} required />
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Durée (sec) *</label>
            <input type="number" required min={0} value={form.duree_secondes} onChange={(e) => set('duree_secondes', +e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Description courte *</label>
          <textarea required rows={2} value={form.descriptionCourte} onChange={(e) => set('descriptionCourte', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Description longue (HTML)</label>
          <textarea rows={6} value={form.descriptionLongue} onChange={(e) => set('descriptionLongue', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2" /></div>
        <Field label="YouTube ID" value={form.youtubeId} onChange={(v) => set('youtubeId', v)} />
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Image OG</label>
          <ImageUpload value={form.ogImage} onChange={(url) => set('ogImage', url)} /></div>
        <button type="submit" disabled={saving}
          className="bg-gray-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-black disabled:opacity-50">
          {saving ? 'Enregistrement…' : 'Créer le film'}
        </button>
      </form>
    </div>
  );
}

function Field({ label, value, onChange, required }: { label: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input type="text" required={required} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2" />
    </div>
  );
}
