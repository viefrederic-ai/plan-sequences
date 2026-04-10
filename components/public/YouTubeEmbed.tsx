'use client';

import { useState } from 'react';

type Props = { youtubeId: string; title: string };

export default function YouTubeEmbed({ youtubeId, title }: Props) {
  const [loaded, setLoaded] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;

  return (
    <div className="relative w-full aspect-video rounded-card overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[#0f1011]">
      {loaded ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerated-sensors; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="absolute inset-0 w-full h-full group"
          aria-label={`Lire la vidéo : ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumb}
            alt={`Miniature : ${title}`}
            loading="lazy"
            className="w-full h-full object-cover opacity-75 group-hover:opacity-95 transition-opacity duration-500"
          />
          {/* Gradient overlay */}
          <span className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent" />
          {/* Play button */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-[72px] h-[72px] rounded-full bg-[#e8c547] text-[#050505] flex items-center justify-center shadow-[0_0_40px_rgba(232,197,71,0.3)] group-hover:scale-110 group-hover:shadow-[0_0_60px_rgba(232,197,71,0.45)] transition-all duration-300">
              <svg width="24" height="28" viewBox="0 0 24 28" fill="currentColor">
                <path d="M22 14L2 26V2L22 14Z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
