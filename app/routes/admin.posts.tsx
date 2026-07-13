import { Link, useFetcher } from "react-router";
import type { Route } from "./+types/admin.posts";
import { requireAdmin } from "~/lib/session.server";
import { deletePost, getAllPosts, setPublicado } from "~/lib/notion.server";

export function meta() {
  return [{ title: "Posts do blog — Painel Lona Líquida" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireAdmin(request);
  const posts = await getAllPosts();
  return { posts };
}

export async function action({ request }: Route.ActionArgs) {
  await requireAdmin(request);
  const formData = await request.formData();
  const intent = formData.get("intent");
  const id = String(formData.get("id"));

  if (intent === "toggle-publicado") {
    await setPublicado(id, formData.get("publicado") === "true");
  }
  if (intent === "excluir") {
    await deletePost(id);
  }

  return { ok: true };
}

export default function AdminPosts({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink-950">Posts do blog</h1>
        <Link
          to="/admin/posts/novo"
          className="rounded-full bg-brand-blue-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-600"
        >
          + Novo post
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-mist-200 bg-white">
        {posts.length === 0 ? (
          <p className="p-8 text-center text-ink-950/50">
            Nenhum post criado ainda.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-mist-50 text-ink-950/50">
              <tr>
                <th className="px-6 py-3 font-semibold">Título</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <PostRow key={post.id} post={post} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function PostRow({
  post,
}: {
  post: Awaited<ReturnType<typeof getAllPosts>>[number];
}) {
  const fetcher = useFetcher();

  return (
    <tr className="border-t border-mist-200">
      <td className="px-6 py-4">
        <Link to={`/admin/posts/${post.id}`} className="font-semibold text-ink-950 hover:text-brand-blue-600">
          {post.titulo || "(sem título)"}
        </Link>
      </td>
      <td className="px-6 py-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            post.publicado
              ? "bg-brand-blue-50 text-brand-blue-700"
              : "bg-mist-100 text-ink-950/50"
          }`}
        >
          {post.publicado ? "Publicado" : "Rascunho"}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex gap-3">
          <fetcher.Form method="post">
            <input type="hidden" name="intent" value="toggle-publicado" />
            <input type="hidden" name="id" value={post.id} />
            <input type="hidden" name="publicado" value={String(!post.publicado)} />
            <button className="text-sm font-semibold text-brand-blue-600 hover:text-brand-blue-700">
              {post.publicado ? "Despublicar" : "Publicar"}
            </button>
          </fetcher.Form>

          <fetcher.Form
            method="post"
            onSubmit={(e) => {
              if (!confirm("Excluir este post?")) e.preventDefault();
            }}
          >
            <input type="hidden" name="intent" value="excluir" />
            <input type="hidden" name="id" value={post.id} />
            <button className="text-sm font-semibold text-brand-red-500 hover:text-brand-red-600">
              Excluir
            </button>
          </fetcher.Form>
        </div>
      </td>
    </tr>
  );
}
