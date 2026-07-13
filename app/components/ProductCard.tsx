import { Link } from "react-router";
import type { Product } from "~/lib/products";

const accent: Record<Product["cor"], string> = {
  blue: "bg-brand-blue-500",
  red: "bg-brand-red-500",
  yellow: "bg-safety-yellow-500",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/produtos/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white transition hover:-translate-y-1 hover:shadow-liquid"
    >
      <div className={`relative h-40 ${accent[product.cor]}`}>
        {product.destaque ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink-950">
            {product.destaque}
          </span>
        ) : null}
        <p className="absolute bottom-4 left-4 font-mono text-xs uppercase tracking-wide text-white/80">
          {product.categoria}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-lg font-bold text-ink-950">
          {product.nome}
        </h3>
        <p className="text-sm leading-relaxed text-ink-950/60">
          {product.resumo}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="font-mono font-semibold text-brand-blue-600">
            {product.rendimentoM2PorLitro} m²/L por demão
          </span>
          <span className="font-semibold text-ink-950 opacity-0 transition group-hover:opacity-100">
            Ver detalhes →
          </span>
        </div>
      </div>
    </Link>
  );
}
