import { data, Form, Link, redirect } from "react-router";
import type { Route } from "./+types/admin.posts.$id";
import { Button } from "~/components/ui/Button";
import { requireAdmin } from "~/lib/session.server";
import { deletePost, getPostById, setPublicado } from "~/lib/notion.server";

export function meta() {
  return [{ title: "Detalhe do post — Painel Lona Líquida" }];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  await requireAdmin(request);
  const post = await getPostById(params.id);
  if (!post) {
    throw data("Post não encontrado", { status: 404 });
  }
  return { post };
}

export async function action({ request, params }: Route.ActionArgs) {
  await requireAdmin(request);
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "toggle-publicado") {
    await setPublicado(params.id, formData.get("publicado") === "true");
    return { ok: true };
  }
  if (intent === "excluir") {
    await deletePost(params.id);
    return redirect("/admin/posts");
  }
  return null;
}

export default function AdminPostDetail({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;
  const notionUrl = `https://notion.so/${post.id.replace(/-/g, "")}`;

  return (
    <div className="max-w-2xl">
      <Link to="/admin/posts" className="text-sm font-semibold text-brand-blue-600">
        ← Voltar aos posts
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink-950">{post.titulo}</h1>
          <span
            className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              post.publicado
                ? "bg-brand-blue-50 text-brand-blue-700"
                : "bg-mist-100 text-ink-950/50"
            }`}
          >
            {post.publicado ? "Publicado" : "Rascunho"}
          </span>
        </div>
      </div>

      <p className="mt-6 text-ink-950/70">{post.resumo}</p>

      {post.capaUrl ? (
        <img src={post.capaUrl} alt="" className="mt-6 aspect-video w-full rounded-2xl object-cover" />
      ) : null}

      <div className="prose mt-8 max-w-none text-ink-950/80">
        {post.conteudo.split("\n\n").map((p, i) => (
          <p key={i} className="mb-4 leading-relaxed">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-mist-200 pt-6">
        <Form method="post">
          <input type="hidden" name="intent" value="toggle-publicado" />
          <input type="hidden" name="publicado" value={String(!post.publicado)} />
          <Button type="submit" variant="primary">
            {post.publicado ? "Despublicar" : "Publicar"}
          </Button>
        </Form>

        <a
          href={notionUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-full border border-ink-950/15 px-6 py-3 text-sm font-semibold text-ink-950 hover:border-ink-950/40"
        >
          Editar conteúdo no Notion ↗
        </a>

        <Form
          method="post"
          onSubmit={(e) => {
            if (!confirm("Excluir este post?")) e.preventDefault();
          }}
        >
          <input type="hidden" name="intent" value="excluir" />
          <Button type="submit" variant="secondary">
            Excluir
          </Button>
        </Form>
      </div>
    </div>
  );
}
