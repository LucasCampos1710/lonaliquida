import { Link } from "react-router";
import { Container } from "./ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-24 pt-16 text-white md:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-brand-blue-600/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-brand-red-500/20 blur-3xl"
      />

      <Container className="relative grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-safety-yellow-400">
            Base etanol · Baixo odor · Alta aderência
          </p>

          <h1 className="text-balance mt-6 text-4xl font-bold leading-[1.05] md:text-6xl">
            Uma demão líquida.
            <br />
            <span className="text-brand-blue-300">Uma barreira sólida</span>{" "}
            contra a água.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-white/70">
            Impermeabilizante base etanol para pintura residencial, prédios,
            construções e baldrames. Aplica como tinta, seca rápido e forma
            uma membrana elástica que não deixa a umidade passar.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/calculadora"
              className="rounded-full bg-safety-yellow-500 px-7 py-3.5 text-sm font-bold text-ink-950 transition hover:bg-safety-yellow-400"
            >
              Calcular quanto preciso
            </Link>
            <Link
              to="/produtos"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/50"
            >
              Ver catálogo de produtos
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 text-sm">
            <div>
              <dt className="text-white/50">Rendimento médio</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-white">3,5 m²/L</dd>
            </div>
            <div>
              <dt className="text-white/50">Secagem ao toque</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-white">2 horas</dd>
            </div>
            <div>
              <dt className="text-white/50">Uso indicado</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-white">Interno/Externo</dd>
            </div>
          </dl>
        </div>

        <HeroShieldGraphic />
      </Container>
    </section>
  );
}

/** Peça-assinatura: um pincelada líquida se solidifica em um escudo. */
function HeroShieldGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <linearGradient id="shieldGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-brand-blue-500)" />
            <stop offset="100%" stopColor="var(--color-brand-blue-700)" />
          </linearGradient>
          <linearGradient id="dripGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-brand-red-400)" />
            <stop offset="100%" stopColor="var(--color-brand-red-600)" />
          </linearGradient>
        </defs>

        <path
          d="M200 30 L340 90 V210 C340 300 280 350 200 380 C120 350 60 300 60 210 V90 Z"
          fill="url(#shieldGradient)"
          className="origin-center animate-[shield-rise_2.4s_ease-out]"
        />

        <path
          d="M120 140 C160 120 240 120 280 140 C260 190 300 230 260 270 C220 310 180 310 140 270 C100 230 140 190 120 140 Z"
          fill="url(#dripGradient)"
          opacity="0.9"
        />

        <circle cx="200" cy="205" r="6" fill="var(--color-safety-yellow-400)" />
      </svg>

      <style>{`
        @keyframes shield-rise {
          from { transform: translateY(24px) scale(0.94); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          svg path { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
