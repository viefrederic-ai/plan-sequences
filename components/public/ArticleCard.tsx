import Link from 'next/link';

type Props = {
  article: {
    slug: string;
    titre: string;
    description: string;
    ogImage?: string | null;
    createdAt: Date | string;
  };
};

export default function ArticleCard({ article }: Props) {
  const date = new Date(article.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block rounded-card overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] hover:border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200"
    >
      {article.ogImage && (
        <div className="aspect-[16/9] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.ogImage}
            alt={article.titre}
            loading="lazy"
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-smooth"
          />
        </div>
      )}
      <div className="p-5">
        <p className="caption-mono mb-3">Article · {date}</p>
        <h3 className="text-[17px] font-medium tracking-tight leading-snug text-[#f7f8f8] group-hover:text-[#e8c547] transition-colors">
          {article.titre}
        </h3>
        <p className="text-[13px] text-[#a0a0a0] mt-3 line-clamp-3 leading-relaxed">
          {article.description}
        </p>
      </div>
    </Link>
  );
}
