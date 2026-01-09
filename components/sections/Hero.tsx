import { CTAButton } from "@/components/CTAButton";
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 lg:text-6xl">
            Transforme sua vida através da{" "}
            <span className="text-blue-600">Psicanálise</span>
          </h1>
          <p className="mb-4 text-xl text-gray-700 lg:text-2xl">
            Aprenda os fundamentos da psicanálise e desenvolva uma compreensão
            profunda sobre si mesmo e sobre as pessoas ao seu redor
          </p>
          <p className="mb-8 text-lg text-gray-600">
            Um método exclusivo criado por Andreia Viana para quem quer se
            conhecer verdadeiramente e ajudar outras pessoas a fazerem o mesmo
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton variant="primary" />
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}?text=${encodeURIComponent("Olá! Tenho interesse no Curso de Psicanálise.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#25D366] bg-white px-8 py-4 font-semibold text-lg text-[#25D366] transition-all hover:bg-green-50"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            ✓ Sem mensalidades ocultas ✓ Acesso vitalício ✓ Suporte especializado
          </p>
        </div>
      </div>
    </section>
  );
}
