import { Link } from "react-router";
import { Container } from "./ui/Container";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink-950 text-white/80">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-red-500 text-sm">
              LL
            </span>
            Lona Líquida
          </p>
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
