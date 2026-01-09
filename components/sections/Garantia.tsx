import { ShieldCheck } from "lucide-react";

export function Garantia() {
  return (
    <section className="bg-gray-50 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-lg border-2 border-green-300 bg-white p-8 shadow-lg md:p-12">
            <div className="mb-6 flex items-center justify-center">
              <div className="rounded-full bg-green-100 p-6">
                <ShieldCheck className="h-16 w-16 text-green-600" />
              </div>
            </div>
            <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
              Garantia Incondicional de 7 Dias
            </h2>
            <p className="mb-6 text-center text-lg text-gray-700">
              Estamos tão confiantes de que você vai amar este curso que
              oferecemos uma garantia completa. Se em até 7 dias você não
              estiver satisfeito, devolvemos 100% do seu investimento, sem
              perguntas.
            </p>
            <div className="rounded-lg bg-green-50 p-6">
              <p className="text-center font-semibold text-green-900">
                Sem riscos. Sem complicações. Apenas resultados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
