'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Tag = { id: number; nom: string; slug: string };

export default function AdminTagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [nom, setNom] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const router = useRouter();

  const load = () => fetch('/api/admin/tags').then((r) => r.json()).then(setTags);
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim()) return;
    setSaving(true);
    await fetch('/api/admin/tags', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nom }),
    });
    setSaving(false);
    setNom('');
    load();
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/admin/tags?id=${id}`, { method: 'DELETE' });
    setConfirmId(null);
    load();
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Tags</h1>

      <form onSubmit={handleCreate} className="flex gap-2 mb-8">
        <input type="text" placeholder="Nom du tag" value={nom} onChange={(e) => setNom(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
        <button type="submit" disabled={saving}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-black disabled:opacity-50">
          {saving ? '…' : '+ Ajouter'}
        </button>
      </form>

      <ul className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {tags.map((t) => (
          <li key={t.id} className="px-4 py-3 flex justify-between items-center">
            <span><b>{t.nom}</b> <span className="text-gray-400 text-sm">({t.slug})</span></span>
            <button type="button" onClick={() => setConfirmId(t.id)} className="text-red-600 text-sm hover:underline">Supprimer</button>
          </li>
        ))}
        {tags.length === 0 && <li className="px-4 py-6 text-gray-500 text-sm text-center">Aucun tag.</li>}
      </ul>

      {confirmId !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-semibold text-lg text-gray-900">Supprimer ce tag ?</h3>
            <p className="text-gray-600 mt-2 text-sm">Le tag sera retiré de tous les contenus associés.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded border border-gray-300 text-gray-700">Annuler</button>
              <button onClick={() => handleDelete(confirmId)} className="px-4 py-2 rounded bg-red-600 text-white">Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
