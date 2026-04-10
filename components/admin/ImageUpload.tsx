'use client';

import { useState } from 'react';

type Props = { value?: string | null; onChange: (url: string) => void };

export default function ImageUpload({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    if (file.size > 5 * 1024 * 1024) return setError('Image trop lourde (max 5 Mo).');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
      return setError('Format non supporté (jpg, png, webp uniquement).');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Upload échoué');
      const data = await res.json();
      onChange(data.url);
    } catch (e: any) {
      setError(e.message || 'Erreur');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {value && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={value} alt="Aperçu" className="max-h-40 rounded border border-gray-200" />
      )}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        disabled={uploading}
        className="block text-sm"
      />
      {uploading && <p className="text-sm text-gray-500">Envoi en cours…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
