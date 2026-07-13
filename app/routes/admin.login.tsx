import { Form, data, useNavigation, useSearchParams } from "react-router";
import type { Route } from "./+types/admin.login";
import { Field, Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";
import { loginSchema, parseFormData } from "~/lib/validations";
import { createUserSession, verifyAdminCredentials } from "~/lib/session.server";

export function meta() {
  return [{ title: "Entrar — Painel Lona Líquida" }];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const result = parseFormData(loginSchema, formData);

  if (!result.success) {
    return data({ errors: result.errors }, { status: 400 });
  }

  let valido = false;
  try {
    valido = verifyAdminCredentials(result.data.email, result.data.senha);
  } catch (error) {
    return data(
      { errors: { form: (error as Error).message } },
      { status: 500 }
    );
  }

  if (!valido) {
    return data(
      { errors: { form: "E-mail ou senha incorretos." } },
      { status: 401 }
    );
  }

  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirectTo") || "/admin";
  return createUserSession(result.data.email, redirectTo);
}

export default function AdminLogin({ actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const errors = actionData?.errors ?? {};

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 px-6">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8">
        <p className="flex items-center gap-2 font-display text-lg font-bold text-ink-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue-500 text-sm text-white">
            LL
          </span>
          Painel administrativo
        </p>
        <p className="mt-2 text-sm text-ink-950/60">
          Publique artigos no blog integrado ao Notion.
        </p>

        <Form method="post" className="mt-8 flex flex-col gap-4">
          <input
            type="hidden"
            name="redirectTo"
            value={searchParams.get("redirectTo") ?? "/admin"}
          />
          <Field label="E-mail" htmlFor="email" error={errors.email}>
            <Input id="email" name="email" type="email" hasError={!!errors.email} />
          </Field>
          <Field label="Senha" htmlFor="senha" error={errors.senha}>
            <Input id="senha" name="senha" type="password" hasError={!!errors.senha} />
          </Field>

          {errors.form ? (
            <p role="alert" className="text-sm font-medium text-brand-red-600">
              {errors.form}
            </p>
          ) : null}

          <Button type="submit" disabled={navigation.state === "submitting"} className="mt-2">
            {navigation.state === "submitting" ? "Entrando..." : "Entrar"}
          </Button>
        </Form>
      </div>
    </div>
  );
}
