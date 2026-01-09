import { CTAButton } from "@/components/CTAButton";
import { Check } from "lucide-react";

export function Oferta() {
  const inclusos = [
    "Acesso vitalício a todo o conteúdo",
    "Todos os bônus exclusivos",
    "Material complementar em PDF",
    "Suporte via comunidade exclusiva",
    "Atualizações futuras sem custo adicional",
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Sua Oferta Especial
            </h2>
            <p className="text-lg text-gray-600">
              Uma oportunidade única de transformação
            </p>
          </div>

          <div className="rounded-lg border-2 border-blue-400 bg-gradient-to-br from-blue-50 to-white p-8 shadow-xl md:p-12">
            <div className="mb-8 text-center">
              <div className="mb-4">
                <span className="text-sm text-gray-600 line-through">
                  De R$ 2.997,00
                </span>
              </div>
              <div className="mb-2">
                <span className="text-5xl font-bold text-blue-600">
                  R$ 997,00
                </span>
              </div>
              <div className="mb-4">
                <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-800">
                  Economia de R$ 2.000,00
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Ou 12x de R$ 99,70 sem juros
              </p>
            </div>

            <div className="mb-8 space-y-4">
              {inclusos.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 flex-shrink-0 text-green-600" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="mb-6 text-center">
              <CTAButton variant="primary" className="w-full md:w-auto" />
            </div>

            <p className="text-center text-sm text-gray-500">
              ✓ Pagamento 100% seguro ✓ Garantia de 7 dias ✓ Acesso imediato
            </p>
          </div>

          <div className="mt-8 rounded-lg bg-yellow-50 border border-yellow-200 p-6 text-center">
            <p className="font-semibold text-yellow-900">
              ⚠️ Esta é uma oferta por tempo limitado
            </p>
            <p className="mt-2 text-sm text-yellow-800">
              Os preços podem voltar ao valor original a qualquer momento.
              Garanta seu lugar agora com o desconto exclusivo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
