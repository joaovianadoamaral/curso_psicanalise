"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { pushDataLayerEvent, getStoredUTMs } from "@/lib/utils";

interface FAQItem {
  pergunta: string;
  resposta: string;
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      pergunta: "O curso é adequado para iniciantes?",
      resposta:
        "Sim! O curso foi pensado para pessoas que estão começando na psicanálise, mas também oferece profundidade para quem já tem algum conhecimento. A didática é clara e acessível, com exemplos práticos que facilitam o entendimento.",
    },
    {
      pergunta: "Quanto tempo tenho para concluir o curso?",
      resposta:
        "Você tem acesso vitalício ao conteúdo! Isso significa que pode estudar no seu ritmo, assistir às aulas quantas vezes quiser e revisar o material sempre que precisar. Não há prazo para conclusão.",
    },
    {
      pergunta: "Recebo certificado ao final?",
      resposta:
        "Sim! Ao concluir todas as aulas e atividades, você receberá um certificado digital que comprova sua participação no curso. O certificado pode ser usado para enriquecer seu currículo profissional.",
    },
    {
      pergunta: "O curso substitui uma formação acadêmica em psicologia?",
      resposta:
        "Não. Este é um curso de formação complementar em psicanálise. Ele oferece conhecimento valioso sobre a área, mas não substitui uma graduação em Psicologia ou outras formações acadêmicas regulamentadas.",
    },
    {
      pergunta: "Como funciona o suporte?",
      resposta:
        "Você terá acesso a uma comunidade exclusiva onde pode fazer perguntas, trocar experiências com outros alunos e receber suporte da nossa equipe. Além disso, há um grupo de WhatsApp para interação mais direta.",
    },
    {
      pergunta: "Posso assistir pelo celular?",
      resposta:
        "Sim! A plataforma é totalmente responsiva e funciona perfeitamente em smartphones, tablets e computadores. Você pode estudar de onde estiver, quando quiser.",
    },
    {
      pergunta: "E se eu não gostar do curso?",
      resposta:
        "Oferecemos uma garantia incondicional de 7 dias. Se você não estiver satisfeito, devolvemos 100% do seu investimento, sem perguntas ou complicações.",
    },
    {
      pergunta: "Os bônus são enviados por e-mail?",
      resposta:
        "Os bônus ficam disponíveis na plataforma junto com o curso principal. Você terá acesso a eles assim que confirmar sua inscrição. Alguns materiais podem ser baixados em PDF.",
    },
    {
      pergunta: "O curso dá direito a exercer a psicanálise clinicamente?",
      resposta:
        "Este curso oferece conhecimento teórico e prático sobre psicanálise. Para exercer a psicanálise clinicamente de forma legal, é necessário cumprir os requisitos legais e regulamentações do seu país/região, que geralmente incluem formação acadêmica adequada e registro profissional.",
    },
    {
      pergunta: "Como funciona o pagamento?",
      resposta:
        "O pagamento pode ser feito via cartão de crédito (em até 12x sem juros) ou boleto bancário. Utilizamos plataformas seguras de pagamento. O acesso ao curso é liberado imediatamente após a confirmação do pagamento.",
    },
    {
      pergunta: "Há aulas ao vivo?",
      resposta:
        "O curso é principalmente gravado para que você possa estudar no seu ritmo. No entanto, oferecemos sessões periódicas de Q&A ao vivo como bônus, onde você pode interagir diretamente com Andreia Viana.",
    },
    {
      pergunta: "Posso compartilhar o acesso com outras pessoas?",
      resposta:
        "Não. O acesso é pessoal e intransferível. Cada inscrição dá direito a um único usuário. Compartilhar login viola nossos termos de uso e pode resultar no cancelamento do acesso.",
    },
  ];

  const handleToggle = (index: number) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);

    if (isOpening) {
      pushDataLayerEvent("faq_expand", {
        faq_index: index,
        faq_question: faqs[index].pergunta,
        ...getStoredUTMs(),
      });
    }
  };

  return (
    <section className="bg-gray-50 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-600">
              Tire suas dúvidas sobre o curso
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 bg-white shadow-sm"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-gray-50"
                  aria-expanded={openIndex === index}
                >
                  <span className="pr-8 font-semibold text-gray-900">
                    {faq.pergunta}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 flex-shrink-0 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 flex-shrink-0 text-gray-500" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="border-t border-gray-100 p-6">
                    <p className="leading-relaxed text-gray-700">
                      {faq.resposta}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="mb-4 text-gray-600">
              Ainda tem dúvidas? Entre em contato conosco!
            </p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}?text=${encodeURIComponent("Olá! Tenho dúvidas sobre o curso.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
