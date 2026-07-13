import { Form, NavLink, Outlet } from "react-router";
import type { Route } from "./+types/admin";
import { requireAdmin } from "~/lib/session.server";

export async function loader({ request }: Route.LoaderArgs) {
  const email = await requireAdmin(request);
  return { email };
}

const links = [
  { to: "/admin", label: "Visão geral", end: true },
  { to: "/admin/posts", label: "Posts do blog", end: false },
];

export default function AdminLayout({ loaderData }: Route.ComponentProps) {
  const { email } = loaderData;

  return (
    <div className="flex min-h-screen bg-mist-50">
      <aside className="flex w-64 flex-none flex-col border-r border-mist-200 bg-white p-6">
        <p className="flex items-center gap-2 font-display text-base font-bold text-ink-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue-500 text-xs text-white">
            LL
          </span>
          Painel
        </p>

        <nav className="mt-8 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-brand-blue-50 text-brand-blue-700"
                    : "text-ink-950/60 hover:bg-mist-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-mist-200 pt-4">
          <p className="truncate text-xs text-ink-950/50">{email}</p>
          <Form method="post" action="/admin/logout" className="mt-2">
            <button className="text-sm font-semibold text-brand-red-500 hover:text-brand-red-600">
              Sair
            </button>
          </Form>
        </div>
      </aside>

      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
}
