import type { Route } from "./+types/blog._index";
import { Container } from "~/components/ui/Container";
import { BlogCard } from "~/components/BlogCard";
import { getPublishedPosts } from "~/lib/notion.server";

export function meta() {
  return [
    { title: "Blog — Lona Líquida" },
    {
      name: "description",
      content: "Guias, dicas e novidades sobre impermeabilização.",
    },
  ];
}

export async function loader() {
  try {
    const posts = await getPublishedPosts();
    return { posts, erroConfiguracao: false };
  } catch {
    return { posts: [], erroConfiguracao: true };
  }
}

export default function BlogIndex({ loaderData }: Route.ComponentProps) {
  const { posts, erroConfiguracao } = loaderData;

  return (
    <section className="py-16">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-blue-600">
          Blog
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ink-950">
          Guias e dicas de impermeabilização
        </h1>

        {erroConfiguracao ? (
          <p className="mt-10 rounded-2xl border border-brand-red-500/30 bg-brand-red-50 px-6 py-4 text-sm text-brand-red-600">
            O blog ainda não está conectado ao Notion. Configure as variáveis
            NOTION_TOKEN e NOTION_DATABASE_ID para publicar artigos.
          </p>
        ) : posts.length === 0 ? (
          <p className="mt-10 text-ink-950/60">
            Nenhum artigo publicado por enquanto. Volte em breve.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
