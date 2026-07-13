import { useMemo, useState } from "react";
import { products } from "~/lib/products";
import { calcularRendimento } from "~/lib/calculator";
import { calculadoraSchema } from "~/lib/validations";

export function Calculator({ compact = false }: { compact?: boolean }) {
  const [produtoSlug, setProdutoSlug] = useState(products[0].slug);
  const [area, setArea] = useState("");
  const [demaos, setDemaos] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const produto = products.find((p) => p.slug === produtoSlug)!;

  const resultado = useMemo(() => {
    const parsed = calculadoraSchema.safeParse({
      produtoSlug,
      areaM2: area,
      demaos: demaos || undefined,
    });

    if (!parsed.success) return null;
    return calcularRendimento(produto, parsed.data.areaM2, parsed.data.demaos);
  }, [produtoSlug, area, demaos, produto]);

  function handleAreaChange(value: string) {
    setArea(value);
    const parsed = calculadoraSchema.shape.areaM2.safeParse(value);
    setErrors((prev) => ({
      ...prev,
      areaM2: parsed.success ? "" : parsed.error.issues[0]?.message ?? "",
    }));
  }

  return (
    <div
      className={`rounded-3xl border border-mist-200 bg-white p-6 ${
        compact ? "" : "md:p-10"
      }`}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="produto" className="text-sm font-semibold text-ink-900">
            Produto
          </label>
          <select
            id="produto"
            value={produtoSlug}
            onChange={(e) => setProdutoSlug(e.target.value)}
            className="rounded-xl border border-mist-200 bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500"
          >
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="area" className="text-sm font-semibold text-ink-900">
            Área a impermeabilizar (m²)
          </label>
          <input
            id="area"
            inputMode="decimal"
            placeholder="Ex.: 45"
            value={area}
            onChange={(e) => handleAreaChange(e.target.value)}
            className={`rounded-xl border bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500 ${
              errors.areaM2 ? "border-brand-red-500" : "border-mist-200"
            }`}
          />
          {errors.areaM2 ? (
            <p role="alert" className="text-sm font-medium text-brand-red-600">
              {errors.areaM2}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label htmlFor="demaos" className="text-sm font-semibold text-ink-900">
            Número de demãos{" "}
            <span className="font-normal text-ink-950/50">
              (recomendado: {produto.demaosRecomendadas})
            </span>
          </label>
          <input
            id="demaos"
            inputMode="numeric"
            placeholder={String(produto.demaosRecomendadas)}
            value={demaos}
            onChange={(e) => setDemaos(e.target.value)}
            className="rounded-xl border border-mist-200 bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500 md:w-48"
          />
        </div>
      </div>

      {resultado ? (
        <div className="mt-8 rounded-2xl bg-ink-950 p-6 text-white md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-safety-yellow-400">
            Resultado estimado
          </p>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-white/50">Produto necessário</p>
              <p className="mt-1 font-mono text-2xl font-bold">
                {resultado.litrosNecessarios} L
              </p>
            </div>
            <div>
              <p className="text-white/50">Demãos consideradas</p>
              <p className="mt-1 font-mono text-2xl font-bold">
                {resultado.demaos}
              </p>
            </div>
            <div>
              <p className="text-white/50">Sobra estimada</p>
              <p className="mt-1 font-mono text-2xl font-bold">
                {resultado.sobraLitros} L
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <p className="text-white/50">Sugestão de compra</p>
            <ul className="mt-2 flex flex-wrap gap-3">
              {resultado.embalagensSugeridas.map((item) => (
                <li
                  key={item.label}
                  className="rounded-full bg-white/10 px-4 py-2 font-mono text-sm"
                >
                  {item.quantidade}× {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="mt-8 text-sm text-ink-950/50">
          Informe a área para ver o rendimento estimado.
        </p>
      )}
    </div>
  );
}
