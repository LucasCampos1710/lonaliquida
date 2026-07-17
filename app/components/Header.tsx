import { NavLink } from "react-router";
import { Container } from "./ui/Container";

const links = [
  { to: "/produtos", label: "Produtos" },
  { to: "/calculadora", label: "Calculadora" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
];

const logoUrl = "https://res.cloudinary.com/lucascampos/image/upload/f_auto/q_auto/v1784248366/logo-lona-liquida_khuyw4.png"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-950/5 bg-mist-50/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-bold text-ink-950">
                  <img
                      src={logoUrl}
                      alt="Logo Lona Liquida"
                      loading="lazy"
                      className="flex w-32 items-center justify-center"

          />
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive ? "text-brand-blue-600" : "text-ink-950/70 hover:text-ink-950"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/calculadora"
          className="rounded-full bg-safety-yellow-500 px-5 py-2.5 text-sm font-bold text-ink-950 transition hover:bg-safety-yellow-400"
        >
          Calcular rendimento
        </NavLink>
      </Container>
    </header>
  );
}
