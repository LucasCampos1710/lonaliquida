import { Link, data } from "react-router";
import type { Route } from "./+types/produto.$slug";
import { Container } from "~/components/ui/Container";
import { Calculator } from "~/components/Calculator";
import { getProductBySlug } from "~/lib/products";

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: "Produto não encontrado — Lona Líquida" }];
  return [
    { title: `${data.product.nome} — Lona Líquida` },
    { name: "description", content: data.product.resumo },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    throw data("Produto não encontrado", { status: 404 });
  }
  return { product };
}

export default function ProdutoDetalhe({ loaderData }: Route.ComponentProps) {
  const { product } = loaderData;

  return (
    <section className="py-16">
      <Container>
        <Link to="/produtos" className="text-sm font-semibold text-brand-blue-600">
          ← Voltar ao catálogo
        </Link>

        <div className="mt-6 grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-red-500">
              {product.categoria}
            </p>
            <h1 className="mt-2 text-4xl font-bold text-ink-950">{product.nome}</h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-950/70">
              {product.descricao}
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.caracteristicas.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2 rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm text-ink-950/80"
                >
                  <span className="mt-1 h-2 w-2 flex-none rounded-full bg-brand-blue-500" />
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {product.embalagens.map((e) => (
                <span
                  key={e.label}
                  className="rounded-full bg-mist-100 px-4 py-2 font-mono text-sm text-ink-950/70"
                >
                  {e.label}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-ink-950 p-8 text-white">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-safety-yellow-400">
              Rendimento de referência
            </p>
            <p className="mt-3 font-mono text-4xl font-bold">
              {product.rendimentoM2PorLitro} m²/L
            </p>
            <p className="mt-1 text-white/60">por demão · {product.demaosRecomendadas} demãos recomendadas</p>
            <Link
              to="/calculadora"
              className="mt-6 inline-flex rounded-full bg-safety-yellow-500 px-5 py-2.5 text-sm font-bold text-ink-950 hover:bg-safety-yellow-400"
            >
              Calcular para minha obra
            </Link>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-ink-950">
            Simule o rendimento com {product.nome}
          </h2>
          <div className="mt-6">
            <Calculator />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ErrorBoundary() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold text-ink-950">Produto não encontrado</h1>
      <p className="mt-3 text-ink-950/60">
        O produto que você procura não existe ou foi removido do catálogo.
      </p>
      <Link
        to="/produtos"
        className="mt-6 inline-flex rounded-full bg-brand-blue-500 px-6 py-3 font-semibold text-white"
      >
        Ver todos os produtos
      </Link>
    </Container>
  );
}
