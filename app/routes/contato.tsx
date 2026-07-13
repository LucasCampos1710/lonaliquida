import { Form, data, useNavigation } from "react-router";
import type { Route } from "./+types/contato";
import { Container } from "~/components/ui/Container";
import { Field, Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";
import { contatoSchema, parseFormData } from "~/lib/validations";

export function meta() {
  return [
    { title: "Contato — Lona Líquida" },
    {
      name: "description",
      content: "Fale com um especialista Lona Líquida sobre seu projeto.",
    },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const result = parseFormData(contatoSchema, formData);

  if (!result.success) {
    return data({ ok: false as const, errors: result.errors }, { status: 400 });
  }

  // Em produção: envie por e-mail, salve em um CRM ou dispare um webhook.
  console.log("Novo contato recebido:", result.data);

  return data({ ok: true as const, errors: {} });
}

const tipos = [
  { value: "residencial", label: "Residencial" },
  { value: "predial", label: "Prédio" },
  { value: "construcao", label: "Construção nova" },
  { value: "baldrame", label: "Baldrame" },
];

export default function Contato({ actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const errors = actionData?.errors ?? {};

  return (
    <section className="py-16">
      <Container className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-blue-600">
          Contato
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ink-950">
          Fale com um especialista
        </h1>
        <p className="mt-3 text-ink-950/60">
          Conte sobre o seu projeto e retornamos com a recomendação de produto
          e quantidade ideal.
        </p>

        {actionData?.ok ? (
          <div className="mt-10 rounded-2xl border border-brand-blue-500/30 bg-brand-blue-50 px-6 py-5 text-brand-blue-700">
            <p className="font-semibold">Mensagem enviada!</p>
            <p className="mt-1 text-sm">
              Recebemos seu contato e responderemos em breve.
            </p>
          </div>
        ) : (
          <Form method="post" className="mt-10 flex flex-col gap-5">
            <Field label="Nome completo" htmlFor="nome" error={errors.nome}>
              <Input id="nome" name="nome" hasError={!!errors.nome} />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="E-mail" htmlFor="email" error={errors.email}>
                <Input id="email" name="email" type="email" hasError={!!errors.email} />
              </Field>
              <Field label="Telefone (com DDD)" htmlFor="telefone" error={errors.telefone}>
                <Input id="telefone" name="telefone" hasError={!!errors.telefone} />
              </Field>
            </div>

            <Field label="Tipo de projeto" htmlFor="tipoProjeto" error={errors.tipoProjeto}>
              <select
                id="tipoProjeto"
                name="tipoProjeto"
                defaultValue=""
                className={`rounded-xl border bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500 ${
                  errors.tipoProjeto ? "border-brand-red-500" : "border-mist-200"
                }`}
              >
                <option value="" disabled>
                  Selecione uma opção
                </option>
                {tipos.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Mensagem" htmlFor="mensagem" error={errors.mensagem}>
              <textarea
                id="mensagem"
                name="mensagem"
                rows={5}
                className={`rounded-xl border bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500 ${
                  errors.mensagem ? "border-brand-red-500" : "border-mist-200"
                }`}
              />
            </Field>

            <Button type="submit" disabled={isSubmitting} className="mt-2 self-start">
              {isSubmitting ? "Enviando..." : "Enviar mensagem"}
            </Button>
          </Form>
        )}
      </Container>
    </section>
  );
}
