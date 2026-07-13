import { Link } from "react-router";
import type { Route } from "./+types/home";
import { Hero } from "~/components/Hero";
import { TrustBar } from "~/components/TrustBar";
import { SectionDivider } from "~/components/SectionDivider";
import { ProductCard } from "~/components/ProductCard";
import { Calculator } from "~/components/Calculator";
import { BlogCard } from "~/components/BlogCard";
import { Container } from "~/components/ui/Container";
import { products } from "~/lib/products";
import { getPublishedPosts } from "~/lib/notion.server";

export function meta() {
  return [
    { title: "Lona Líquida — Impermeabilizante base etanol" },
    {
      name: "description",
      content:
        "Impermeabilizante base etanol para paredes, prédios, construções e baldrames. Aplica como tinta, seca rápido, forma uma membrana elástica contra a água.",
    },
  ];
}

export async function loader() {
  try {
    const posts = (await getPublishedPosts()).slice(0, 3);
    return { posts };
  } catch {
    // Blog opcional: se o Notion não estiver configurado, a home segue sem essa seção.
    return { posts: [] };
  }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;

  return (
    <>
      <Hero />
      <TrustBar />
      <SectionDivider />

      <section className="bg-mist-50 py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-blue-600">
                Catálogo
              </p>
              <h2 className="mt-2 text-3xl font-bold text-ink-950 md:text-4xl">
                Uma linha para cada parte da obra
              </h2>
            </div>
            <Link
              to="/produtos"
              className="text-sm font-semibold text-brand-blue-600 hover:text-brand-blue-700"
            >
              Ver catálogo completo →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-red-500">
                Calculadora
              </p>
              <h2 className="mt-2 text-3xl font-bold text-ink-950 md:text-4xl">
                Quanto produto eu preciso comprar?
              </h2>
              <p className="mt-4 text-ink-950/60">
                Informe a área da superfície e o número de demãos: calculamos o
                total em litros e sugerimos as embalagens com menor desperdício.
              </p>
            </div>
            <Calculator compact />
          </div>
        </Container>
      </section>

      {posts.length > 0 ? (
        <>
          <SectionDivider flip />
          <section className="bg-mist-50 py-20">
            <Container>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-blue-600">
                Blog
              </p>
              <h2 className="mt-2 text-3xl font-bold text-ink-950 md:text-4xl">
                Guias e dicas de impermeabilização
              </h2>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </Container>
          </section>
        </>
      ) : null}
    </>
  );
}
