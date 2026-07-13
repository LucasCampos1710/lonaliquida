import { Link } from "react-router";
import type { BlogPost } from "~/lib/notion.server";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white transition hover:-translate-y-1 hover:shadow-liquid"
    >
      <div
        className="h-40 bg-cover bg-center bg-brand-blue-100"
        style={
          post.capaUrl ? { backgroundImage: `url(${post.capaUrl})` } : undefined
        }
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        {post.dataPublicacao ? (
          <p className="font-mono text-xs uppercase tracking-wide text-ink-950/40">
            {new Date(post.dataPublicacao).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        ) : null}
        <h3 className="font-display text-lg font-bold text-ink-950">
          {post.titulo}
        </h3>
        <p className="text-sm leading-relaxed text-ink-950/60">{post.resumo}</p>
        <span className="mt-auto pt-4 text-sm font-semibold text-brand-blue-600 opacity-0 transition group-hover:opacity-100">
          Ler artigo →
        </span>
      </div>
    </Link>
  );
}
