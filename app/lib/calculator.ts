import type { Product } from "./products";

export type CalculoResultado = {
  areaM2: number;
  demaos: number;
  litrosNecessarios: number;
  embalagensSugeridas: { label: string; quantidade: number }[];
  litrosTotalComprado: number;
  sobraLitros: number;
};

/**
 * Calcula quantos litros de produto são necessários para cobrir uma área,
 * considerando o número de demãos, e sugere a combinação de embalagens
 * que menos desperdiça produto.
 */
export function calcularRendimento(
  product: Product,
  areaM2: number,
  demaosOverride?: number
): CalculoResultado {
  const demaos = demaosOverride ?? product.demaosRecomendadas;
  const litrosNecessarios = areaM2 / product.rendimentoM2PorLitro * demaos;

  const embalagensOrdenadas = [...product.embalagens].sort(
    (a, b) => b.litros - a.litros
  );

  let restante = litrosNecessarios;
  const embalagensSugeridas: { label: string; quantidade: number }[] = [];

  for (const embalagem of embalagensOrdenadas) {
    if (restante <= 0) break;
    const quantidade = Math.floor(restante / embalagem.litros);
    if (quantidade > 0) {
      embalagensSugeridas.push({ label: embalagem.label, quantidade });
      restante -= quantidade * embalagem.litros;
    }
  }

  // Se sobrou uma fração, arredonda para cima usando a menor embalagem disponível
  if (restante > 0.05) {
    const menor = embalagensOrdenadas[embalagensOrdenadas.length - 1];
    const existente = embalagensSugeridas.find((e) => e.label === menor.label);
    if (existente) {
      existente.quantidade += 1;
    } else {
      embalagensSugeridas.push({ label: menor.label, quantidade: 1 });
    }
  }

  const litrosTotalComprado = embalagensSugeridas.reduce((total, item) => {
    const embalagem = product.embalagens.find((e) => e.label === item.label);
    return total + (embalagem ? embalagem.litros * item.quantidade : 0);
  }, 0);

  return {
    areaM2,
    demaos,
    litrosNecessarios: round(litrosNecessarios),
    embalagensSugeridas,
    litrosTotalComprado: round(litrosTotalComprado),
    sobraLitros: round(litrosTotalComprado - litrosNecessarios),
  };
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
