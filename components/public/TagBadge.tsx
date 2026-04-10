import Link from 'next/link';

type Props = { tag: { nom: string; slug: string }; basePath?: string };

export default function TagBadge({ tag, basePath = '/plans-sequences' }: Props) {
  return (
    <Link
      href={`${basePath}?tag=${encodeURIComponent(tag.slug)}`}
      className="inline-block text-[11px] font-medium tracking-wide px-3 py-1 rounded-full border border-[rgba(232,197,71,0.25)] text-[#e8c547] hover:bg-[rgba(232,197,71,0.08)] hover:border-[rgba(232,197,71,0.45)] transition-all duration-200"
    >
      {tag.nom}
    </Link>
  );
}
