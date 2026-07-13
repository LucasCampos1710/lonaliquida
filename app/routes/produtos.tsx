import { useState } from "react";
import { Container } from "~/components/ui/Container";
import { ProductCard } from "~/components/ProductCard";
import { products, type Product } from "~/lib/products";

export function meta() {
  return [
    { title: "Produtos — Lona Líquida" },
    {
      name: "description",
      content:
        "Conheça toda a linha Lona Líquida: fachadas, lajes, baldrames e reservatórios.",
    },
  ];
}

const categorias: Array<Product["categoria"] | "Todos"> = [
  "Todos",
  "Fachadas e Paredes",
  "Baldrames e Fundações",
  "Lajes e Coberturas",
  "Reservatórios",
];

export default function Produtos() {
  const [categoria, setCategoria] = useState<(typeof categorias)[number]>("Todos");

  const filtrados =
    categoria === "Todos" ? products : products.filter((p) => p.categoria === categoria);

  return (
    <section className="py-16">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-blue-600">
          Catálogo completo
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ink-950">
          Encontre o produto certo para o seu projeto
        </h1>
        <p className="mt-3 max-w-2xl text-ink-950/60">
          Pintura residencial, prédios, construções novas ou reforço de
          baldrames — cada linha foi formulada para um tipo de superfície.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCategoria(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                categoria === c
                  ? "bg-ink-950 text-white"
                  : "bg-mist-100 text-ink-950/70 hover:bg-mist-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
