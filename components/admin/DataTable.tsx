'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export type Row = {
  id: number;
  titre: string;
  published?: boolean;
  createdAt: string | Date;
};

type Props = {
  rows: Row[];
  editBase: string;       // ex: /admin/films
  deleteEndpoint: string; // ex: /api/admin/films
  pageSize?: number;
};

export default function DataTable({ rows, editBase, deleteEndpoint, pageSize = 15 }: Props) {
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const paged = rows.slice((page - 1) * pageSize, page * pageSize);

  const handleDelete = async (id: number) => {
    setDeleting(true);
    try {
      const res = await fetch(`${deleteEndpoint}?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setConfirmId(null);
      router.refresh();
    } catch {
      alert('Erreur lors de la suppression');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th className="text-left px-4 py-3">Titre</th>
            <th className="text-left px-4 py-3">Statut</th>
            <th className="text-left px-4 py-3">Date</th>
            <th className="text-right px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {paged.map((r) => (
            <tr key={r.id} className="border-t border-gray-100">
              <td className="px-4 py-3 font-medium text-gray-900">{r.titre}</td>
              <td className="px-4 py-3">
                {r.published === undefined ? (
                  <span className="text-gray-400">—</span>
                ) : r.published ? (
                  <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs">Publié</span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs">Brouillon</span>
                )}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {new Date(r.createdAt).toLocaleDateString('fr-FR')}
              </td>
              <td className="px-4 py-3 text-right space-x-2">
                <Link href={`${editBase}/${r.id}/edit`} className="text-blue-600 hover:underline">Éditer</Link>
                <button type="button" onClick={() => setConfirmId(r.id)} className="text-red-600 hover:underline">Supprimer</button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-500">Aucun résultat</td></tr>
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-100 text-sm">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} className="px-3 py-1 rounded border disabled:opacity-50">← Précédent</button>
          <span>Page {page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1 rounded border disabled:opacity-50">Suivant →</button>
        </div>
      )}

      {confirmId !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-semibold text-lg text-gray-900">Confirmer la suppression</h3>
            <p className="text-gray-600 mt-2 text-sm">Cette action est irréversible.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded border border-gray-300 text-gray-700">Annuler</button>
              <button disabled={deleting} onClick={() => handleDelete(confirmId)} className="px-4 py-2 rounded bg-red-600 text-white disabled:opacity-50">
                {deleting ? 'Suppression…' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
