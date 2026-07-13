import { z } from "zod";

export const calculadoraSchema = z.object({
  produtoSlug: z.string().min(1, "Selecione um produto."),
  areaM2: z.coerce
    .number({ invalid_type_error: "Informe a área em metros quadrados." })
    .positive("A área precisa ser maior que zero.")
    .max(1_000_000, "Informe uma área válida."),
  demaos: z.coerce
    .number()
    .int("O número de demãos deve ser um número inteiro.")
    .min(1, "Mínimo de 1 demão.")
    .max(6, "Máximo de 6 demãos.")
    .optional(),
});

export type CalculadoraInput = z.infer<typeof calculadoraSchema>;

export const contatoSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo.")
    .max(120, "Nome muito longo."),
  email: z.string().trim().email("Informe um e-mail válido."),
  telefone: z
    .string()
    .trim()
    .min(10, "Informe um telefone com DDD.")
    .max(20, "Telefone inválido.")
    .regex(/^[\d()\-\s+]+$/, "Use apenas números, espaços, ( ) e -."),
  tipoProjeto: z.enum(["residencial", "predial", "construcao", "baldrame"], {
    errorMap: () => ({ message: "Selecione o tipo de projeto." }),
  }),
  mensagem: z
    .string()
    .trim()
    .min(10, "Conte um pouco mais sobre o seu projeto (mín. 10 caracteres).")
    .max(2000, "Mensagem muito longa."),
});

export type ContatoInput = z.infer<typeof contatoSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
  senha: z.string().min(6, "A senha deve ter no mínimo 6 caracteres."),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const postSchema = z.object({
  titulo: z
    .string()
    .trim()
    .min(4, "O título deve ter no mínimo 4 caracteres.")
    .max(150, "Título muito longo."),
  resumo: z
    .string()
    .trim()
    .min(10, "Escreva um resumo curto para a listagem do blog.")
    .max(300, "Resumo muito longo (máx. 300 caracteres)."),
  conteudo: z
    .string()
    .trim()
    .min(20, "O conteúdo precisa ter pelo menos 20 caracteres."),
  capaUrl: z
    .string()
    .trim()
    .url("Informe uma URL de imagem válida.")
    .optional()
    .or(z.literal("")),
  publicado: z.coerce.boolean().default(false),
});

export type PostInput = z.infer<typeof postSchema>;

/** Extrai e valida um FormData usando um schema Zod, retornando erros por campo. */
export function parseFormData<T extends z.ZodTypeAny>(
  schema: T,
  formData: FormData
):
  | { success: true; data: z.infer<T> }
  | { success: false; errors: Record<string, string> } {
  const raw = Object.fromEntries(formData);
  const result = schema.safeParse(raw);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return { success: false, errors };
}
