import { Gift, Book, Video, FileText } from "lucide-react";

export function Bonus() {
  const bonus = [
    {
      icon: Book,
      titulo: "E-book exclusivo",
      descricao:
        "Guia completo sobre 'Autoconhecimento através da Psicanálise' em PDF",
      valor: "R$ 97,00",
    },
    {
      icon: Video,
      titulo: "Workshop gravado",
      descricao:
        "Acesso a um workshop exclusivo sobre 'Interpretação de Sonhos'",
      valor: "R$ 197,00",
    },
    {
      icon: FileText,
      titulo: "Planilhas e templates",
      descricao:
        "Materiais práticos para aplicar os conceitos no seu dia a dia",
      valor: "R$ 67,00",
    },
    {
      icon: Gift,
      titulo: "Consultoria em grupo",
      descricao:
        "Sessão ao vivo de Q&A com Andreia Viana para tirar suas dúvidas",
      valor: "R$ 297,00",
    },
  ];

  const valorTotalBonus = bonus.reduce((acc, b) => {
    const valor = parseInt(b.valor.replace(/[^\d]/g, ""));
    return acc + valor;
  }, 0);

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Bônus Exclusivos
            </h2>
            <p className="text-lg text-gray-600">
              Ao se inscrever agora, você leva estes bônus sem custo adicional
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {bonus.map((item, index) => (
              <div
                key={index}
                className="relative rounded-lg border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white p-6"
              >
                <div className="absolute right-4 top-4 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
                  BÔNUS
                </div>
                <div className="mb-4">
                  <div className="mb-3 inline-block rounded-lg bg-purple-100 p-3">
                    <item.icon className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {item.titulo}
                </h3>
                <p className="mb-4 text-gray-600">{item.descricao}</p>
                <p className="text-sm font-semibold text-purple-600">
                  Valor: {item.valor}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-lg border-2 border-green-400 bg-green-50 p-8 text-center">
            <p className="text-xl font-bold text-green-900">
              Valor total dos bônus: R$ {valorTotalBonus.toLocaleString("pt-BR")}
            </p>
            <p className="mt-2 text-lg text-green-700">
              Seus exclusivamente ao se inscrever agora
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
