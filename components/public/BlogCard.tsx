import Link from 'next/link';

type Props = {
  post: {
    slug: string;
    titre: string;
    description: string;
    ogImage?: string | null;
    createdAt: Date | string;
  };
};

export default function BlogCard({ post }: Props) {
  const date = new Date(post.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-card border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] hover:border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200 p-5"
    >
      <p className="caption-mono mb-3">Blog · {date}</p>
      <h3 className="text-[15px] font-medium tracking-tight text-[#f7f8f8] group-hover:text-[#e8c547] transition-colors">
        {post.titre}
      </h3>
      <p className="text-[13px] text-[#a0a0a0] mt-2.5 line-clamp-2 leading-relaxed">
        {post.description}
      </p>
    </Link>
  );
}
