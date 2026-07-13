import { Link, data } from "react-router";
import type { Route } from "./+types/blog.$slug";
import { Container } from "~/components/ui/Container";
import { getPostBySlug } from "~/lib/notion.server";

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: "Artigo não encontrado — Lona Líquida" }];
  return [
    { title: `${data.post.titulo} — Lona Líquida` },
    { name: "description", content: data.post.resumo },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const post = await getPostBySlug(params.slug);
  if (!post || !post.publicado) {
    throw data("Artigo não encontrado", { status: 404 });
  }
  return { post };
}

export default function BlogPost({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;

  return (
    <article className="py-16">
      <Container className="max-w-2xl">
        <Link to="/blog" className="text-sm font-semibold text-brand-blue-600">
          ← Voltar ao blog
        </Link>

        {post.dataPublicacao ? (
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-ink-950/40">
            {new Date(post.dataPublicacao).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        ) : null}

        <h1 className="mt-3 text-4xl font-bold text-ink-950">{post.titulo}</h1>
        <p className="mt-4 text-lg text-ink-950/60">{post.resumo}</p>

        {post.capaUrl ? (
          <img
            src={post.capaUrl}
            alt=""
            className="mt-8 aspect-video w-full rounded-3xl object-cover"
          />
        ) : null}

        <div className="prose prose-lg mt-10 max-w-none text-ink-950/80">
          {post.conteudo.split("\n\n").map((paragrafo, i) => (
            <p key={i} className="mb-5 leading-relaxed">
              {paragrafo}
            </p>
          ))}
        </div>
      </Container>
    </article>
  );
}

export function ErrorBoundary() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold text-ink-950">Artigo não encontrado</h1>
      <Link
        to="/blog"
        className="mt-6 inline-flex rounded-full bg-brand-blue-500 px-6 py-3 font-semibold text-white"
      >
        Ver todos os artigos
      </Link>
    </Container>
  );
}
