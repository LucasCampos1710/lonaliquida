import { Container } from "~/components/ui/Container";
import { Calculator } from "~/components/Calculator";

export function meta() {
  return [
    { title: "Calculadora de rendimento — Lona Líquida" },
    {
      name: "description",
      content:
        "Calcule quantos litros de impermeabilizante você precisa comprar de acordo com a área e o número de demãos.",
    },
  ];
}

export default function Calculadora() {
  return (
    <section className="py-16">
      <Container className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-red-500">
          Calculadora
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ink-950">
          Calcule o rendimento da sua obra
        </h1>
        <p className="mt-3 text-ink-950/60">
          Escolha o produto, informe a área da superfície e o número de
          demãos. Mostramos o total em litros e a melhor combinação de
          embalagens para você comprar sem desperdício.
        </p>

        <div className="mt-10">
          <Calculator />
        </div>
      </Container>
    </section>
  );
}
