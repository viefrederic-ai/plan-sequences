import Link from 'next/link';

type Props = {
  film: {
    slug: string;
    titre: string;
    realisateur: string;
    annee: number;
    duree_secondes: number;
    descriptionCourte: string;
    youtubeId?: string | null;
    ogImage?: string | null;
  };
};

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}′${s.toString().padStart(2, '0')}″`;
}

export default function FilmCard({ film }: Props) {
  const thumb =
    film.ogImage || (film.youtubeId ? `https://i.ytimg.com/vi/${film.youtubeId}/hqdefault.jpg` : null);

  return (
    <Link
      href={`/plans-sequences/${film.slug}`}
      className="group block rounded-card overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] hover:border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200"
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-[#0f1011] relative overflow-hidden">
        {thumb && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={thumb}
            alt={film.titre}
            loading="lazy"
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-smooth"
          />
        )}
        {/* Duration badge — monospace gold */}
        <span className="absolute bottom-3 right-3 bg-[#050505]/85 text-[#e8c547] text-[11px] font-mono font-medium tracking-wide px-2.5 py-1 rounded-md border border-[rgba(232,197,71,0.2)]">
          {formatDuration(film.duree_secondes)}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-[15px] font-medium tracking-tight text-[#f7f8f8] group-hover:text-[#e8c547] transition-colors">
          {film.titre}
          <span className="ml-2 text-[#666] font-normal">{film.annee}</span>
        </h3>
        <p className="text-[13px] text-[#666] mt-1.5">{film.realisateur}</p>
        <p className="text-[13px] text-[#a0a0a0] mt-3 line-clamp-2 leading-relaxed">
          {film.descriptionCourte}
        </p>
      </div>
    </Link>
  );
}
