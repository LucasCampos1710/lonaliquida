import { Link } from "react-router";
import { Container } from "./ui/Container";

const logoUrl = "https://res.cloudinary.com/lucascampos/image/upload/f_auto/q_auto/v1784248366/logo-lona-liquida_khuyw4.png"


export function Footer() {
  return (
    <footer className="mt-24 bg-ink-950 text-white/80">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img
              src={logoUrl}
              alt="Logo Lona Liquida"
              loading="lazy"
              className="flex w-32 items-center justify-center"

  />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Impermeabilizantes base etanol para pintura residencial, predial,
            construções e baldrames. Uma camada líquida que vira barreira sólida
            contra a água.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/40">
            Navegação
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/produtos" className="hover:text-white">Produtos</Link></li>
            <li><Link to="/calculadora" className="hover:text-white">Calculadora de rendimento</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link to="/contato" className="hover:text-white">Contato</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/40">
            Contato
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            <li>contato@lonaliquida.com.br</li>
            <li>(11) 4000-0000</li>
            <li>Seg. a Sex., 8h às 18h</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Lona Líquida. Todos os direitos reservados.
      </div>
    </footer>
  );
}
