import { Form, data, redirect, useNavigation } from "react-router";
import type { Route } from "./+types/admin.posts.novo";
import { Field, Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";
import { postSchema, parseFormData } from "~/lib/validations";
import { requireAdmin } from "~/lib/session.server";
import { createPost } from "~/lib/notion.server";

export function meta() {
  return [{ title: "Novo post — Painel Lona Líquida" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireAdmin(request);
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  await requireAdmin(request);
  const formData = await request.formData();
  const result = parseFormData(postSchema, formData);

  if (!result.success) {
    return data({ errors: result.errors }, { status: 400 });
  }

  try {
    await createPost({
      titulo: result.data.titulo,
      resumo: result.data.resumo,
      conteudo: result.data.conteudo,
      capaUrl: result.data.capaUrl || undefined,
      publicado: result.data.publicado,
    });
  } catch (error) {
    return data(
      { errors: { form: (error as Error).message } },
      { status: 500 }
    );
  }

  return redirect("/admin/posts");
}

export default function NovoPost({ actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const errors = actionData?.errors ?? {};

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-ink-950">Novo post</h1>
      <p className="mt-1 text-sm text-ink-950/60">
        O post é criado como uma página no seu Database do Notion.
      </p>

      <Form method="post" className="mt-8 flex flex-col gap-5">
        <Field label="Título" htmlFor="titulo" error={errors.titulo}>
          <Input id="titulo" name="titulo" hasError={!!errors.titulo} />
        </Field>

        <Field label="Resumo (aparece na listagem do blog)" htmlFor="resumo" error={errors.resumo}>
          <textarea
            id="resumo"
            name="resumo"
            rows={2}
            className={`rounded-xl border bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500 ${
              errors.resumo ? "border-brand-red-500" : "border-mist-200"
            }`}
          />
        </Field>

        <Field label="URL da imagem de capa (opcional)" htmlFor="capaUrl" error={errors.capaUrl}>
          <Input id="capaUrl" name="capaUrl" placeholder="https://..." hasError={!!errors.capaUrl} />
        </Field>

        <Field label="Conteúdo" htmlFor="conteudo" error={errors.conteudo}>
          <textarea
            id="conteudo"
            name="conteudo"
            rows={12}
            placeholder="Separe os parágrafos com uma linha em branco."
            className={`rounded-xl border bg-white px-4 py-3 text-ink-950 outline-none focus:border-brand-blue-500 ${
              errors.conteudo ? "border-brand-red-500" : "border-mist-200"
            }`}
          />
        </Field>

        <label className="flex items-center gap-2 text-sm font-semibold text-ink-900">
          <input type="checkbox" name="publicado" value="true" className="h-4 w-4 rounded" />
          Publicar imediatamente
        </label>

        {errors.form ? (
          <p role="alert" className="text-sm font-medium text-brand-red-600">
            {errors.form}
          </p>
        ) : null}

        <Button type="submit" disabled={navigation.state === "submitting"} className="self-start">
          {navigation.state === "submitting" ? "Salvando..." : "Salvar post"}
        </Button>
      </Form>
    </div>
  );
}
