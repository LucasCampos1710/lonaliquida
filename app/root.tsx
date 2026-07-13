import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";

import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = "Algo deu errado";
  let message = "Não foi possível carregar esta página. Tente novamente em instantes.";

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "Página não encontrada" : `Erro ${error.status}`;
    message =
      error.status === 404
        ? "O endereço acessado não existe ou foi movido."
        : error.statusText || message;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-950 px-6 text-center text-white">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-brand-red-400">
        {isRouteErrorResponse(error) ? error.status : "Erro"}
      </p>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="max-w-md text-white/70">{message}</p>
      <a
        href="/"
        className="mt-4 rounded-full bg-brand-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-blue-600"
      >
        Voltar para o início
      </a>
    </main>
  );
}
