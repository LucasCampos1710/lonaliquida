import { Container } from "./ui/Container";

const items = [
  { label: "Base etanol", detail: "Baixo odor, cura rápida" },
  { label: "Uso versátil", detail: "Paredes, lajes e baldrames" },
  { label: "Membrana elástica", detail: "Acompanha trincas finas" },
  { label: "Resistente a UV", detail: "Não resseca com o sol" },
];

export function TrustBar() {
  return (
    <div className="bg-white">
      <Container className="grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="border-l-2 border-brand-blue-500 pl-4">
            <p className="font-display text-sm font-bold text-ink-950">
              {item.label}
            </p>
            <p className="mt-1 text-sm text-ink-950/60">{item.detail}</p>
          </div>
        ))}
      </Container>
    </div>
  );
}
