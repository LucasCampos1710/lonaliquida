import { createCookieSessionStorage, redirect } from "react-router";

type SessionData = {
  adminEmail: string;
};

const sessionSecret = process.env.SESSION_SECRET || "dev-secret-troque-em-producao";

export const sessionStorage = createCookieSessionStorage<SessionData>({
  cookie: {
    name: "__lona_liquida_session",
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secrets: [sessionSecret],
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8, // 8 horas
  },
});

export async function createUserSession(email: string, redirectTo: string) {
  const session = await sessionStorage.getSession();
  session.set("adminEmail", email);
  return redirect(redirectTo, {
    headers: { "Set-Cookie": await sessionStorage.commitSession(session) },
  });
}

export async function getAdminEmail(request: Request) {
  const session = await sessionStorage.getSession(request.headers.get("Cookie"));
  return session.get("adminEmail") ?? null;
}

export async function requireAdmin(request: Request) {
  const email = await getAdminEmail(request);
  if (!email) {
    const url = new URL(request.url);
    throw redirect(`/admin/login?redirectTo=${encodeURIComponent(url.pathname)}`);
  }
  return email;
}

export async function destroySession(request: Request) {
  const session = await sessionStorage.getSession(request.headers.get("Cookie"));
  return redirect("/admin/login", {
    headers: { "Set-Cookie": await sessionStorage.destroySession(session) },
  });
}

/**
 * Autenticação simples de administrador único via variáveis de ambiente.
 * Suficiente para o time de marketing que publica no blog; para múltiplos
 * usuários, troque por uma tabela de usuários + hash de senha (bcrypt).
 */
export function verifyAdminCredentials(email: string, senha: string) {
  const validEmail = process.env.ADMIN_EMAIL;
  const validPassword = process.env.ADMIN_PASSWORD;
  if (!validEmail || !validPassword) {
    throw new Error(
      "ADMIN_EMAIL / ADMIN_PASSWORD não configurados no ambiente."
    );
  }
  return email === validEmail && senha === validPassword;
}
