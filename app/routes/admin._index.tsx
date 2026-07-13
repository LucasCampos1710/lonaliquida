import { Link } from "react-router";
import type { Route } from "./+types/admin._index";
import { requireAdmin } from "~/lib/session.server";
import { getAllPosts } from "~/lib/notion.server";

export function meta() {
  return [{ title: "Visão geral — Painel Lona Líquida" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireAdmin(request);
  try {
    const posts = await getAllPosts();
    return {
      total: posts.length,
      publicados: posts.filter((p) => p.publicado).length,
      rascunhos: posts.filter((p) => !p.publicado).length,
      erroConfiguracao: false,
    };
  } catch {
    return { total: 0, publicados: 0, rascunhos: 0, erroConfiguracao: true };
  }
}

export default function AdminIndex({ loaderData }: Route.ComponentProps) {
  const { total, publicados, rascunhos, erroConfiguracao } = loaderData;

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-950">Visão geral</h1>
      <p className="mt-1 text-sm text-ink-950/60">
        Conteúdo do blog gerenciado diretamente no Notion.
      </p>

      {erroConfiguracao ? (
        <div className="mt-8 rounded-2xl border border-brand-red-500/30 bg-brand-red-50 px-6 py-5 text-brand-red-600">
          <p className="font-semibold">Integração com o Notion não configurada</p>
          <p className="mt-1 text-sm">
            Defina <code>NOTION_TOKEN</code> e <code>NOTION_DATABASE_ID</code> no
            arquivo <code>.env</code> para gerenciar os posts por aqui.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card label="Total de posts" value={total} />
          <Card label="Publicados" value={publicados} accent="blue" />
          <Card label="Rascunhos" value={rascunhos} accent="red" />
        </div>
      )}

      <Link
        to="/admin/posts/novo"
        className="mt-8 inline-flex rounded-full bg-brand-blue-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-blue-600"
      >
        + Novo post
      </Link>
    </div>
  );
}

function Card({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "blue" | "red";
}) {
  return (
    <div className="rounded-2xl border border-mist-200 bg-white p-6">
      <p className="text-sm text-ink-950/50">{label}</p>
      <p
        className={`mt-2 font-mono text-3xl font-bold ${
          accent === "blue"
            ? "text-brand-blue-600"
            : accent === "red"
              ? "text-brand-red-500"
              : "text-ink-950"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
