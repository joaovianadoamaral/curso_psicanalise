import type { Metadata } from "next";
import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { CheckCircle2, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Obrigado! | Curso de Psicanálise",
  description:
    "Obrigado por se inscrever no Curso de Psicanálise - Andreia Viana. Confira as próximas etapas.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ObrigadoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 flex items-center justify-center">
            <div className="rounded-full bg-green-100 p-6">
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            </div>
          </div>

          <h1 className="mb-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            Obrigada!
          </h1>
          <p className="mb-8 text-xl text-gray-700">
            Recebemos seu contato com sucesso
          </p>

          <div className="mb-12 rounded-lg border border-gray-200 bg-white p-8 shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Próximos passos
            </h2>
            <p className="mb-6 text-gray-700">
              Em breve você receberá informações exclusivas sobre o curso de
              Psicanálise diretamente no seu e-mail.
            </p>

            <div className="space-y-4 text-left">
              <div className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                  1
                </span>
                <div>
                  <p className="font-semibold text-gray-900">
                    Verifique seu e-mail
                  </p>
                  <p className="text-sm text-gray-600">
                    Enviamos uma mensagem com mais informações sobre o curso
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                  2
                </span>
                <div>
                  <p className="font-semibold text-gray-900">
                    Converse conosco no WhatsApp
                  </p>
                  <p className="text-sm text-gray-600">
                    Nossa equipe está pronta para tirar suas dúvidas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                  3
                </span>
                <div>
                  <p className="font-semibold text-gray-900">
                    Garanta sua vaga
                  </p>
                  <p className="text-sm text-gray-600">
                    As vagas são limitadas. Não perca esta oportunidade!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8 space-y-4">
            <CTAButton
              variant="primary"
              text="Quero me inscrever agora"
              className="w-full md:w-auto"
            />
            <div className="block">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}?text=${encodeURIComponent("Olá! Recebi a confirmação e gostaria de mais informações sobre o curso.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-[#25D366] bg-white px-8 py-4 font-semibold text-lg text-[#25D366] transition-all hover:bg-green-50"
              >
                <MessageCircle className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-lg bg-blue-50 border border-blue-200 p-6">
            <p className="text-sm text-gray-700">
              <strong>Dica:</strong> Adicione nosso e-mail à sua lista de
              contatos para não perder nossas mensagens. Verifique também sua
              caixa de spam caso não receba nosso e-mail.
            </p>
          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              ← Voltar para a página inicial
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
