import { Hero } from "@/components/sections/Hero";
import { ParaQuem } from "@/components/sections/ParaQuem";
import { OQueVoceVaiAprender } from "@/components/sections/OQueVoceVaiAprender";
import { Beneficios } from "@/components/sections/Beneficios";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { QuemE } from "@/components/sections/QuemE";
import { Metodologia } from "@/components/sections/Metodologia";
import { Bonus } from "@/components/sections/Bonus";
import { Garantia } from "@/components/sections/Garantia";
import { Oferta } from "@/components/sections/Oferta";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { LeadForm } from "@/components/LeadForm";
import { CTAButton } from "@/components/CTAButton";
import Script from "next/script";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Curso de Psicanálise - Andreia Viana",
    description:
      "Aprenda psicanálise de forma prática e transformadora com Andreia Viana. Método exclusivo para quem quer se conhecer profundamente.",
    provider: {
      "@type": "Person",
      name: "Andreia Viana",
      jobTitle: "Psicanalista",
      description:
        "Psicanalista com mais de 15 anos de experiência em clínica e ensino.",
    },
    courseCode: "PSICANALISE-001",
    educationalLevel: "intermediate",
    inLanguage: "pt-BR",
    offers: {
      "@type": "Offer",
      price: "997.00",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url: process.env.NEXT_PUBLIC_CHECKOUT_URL || "#",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "O curso é adequado para iniciantes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sim! O curso foi pensado para pessoas que estão começando na psicanálise, mas também oferece profundidade para quem já tem algum conhecimento.",
        },
      },
      {
        "@type": "Question",
        name: "Quanto tempo tenho para concluir o curso?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Você tem acesso vitalício ao conteúdo! Pode estudar no seu ritmo, assistir às aulas quantas vezes quiser e revisar o material sempre que precisar.",
        },
      },
      {
        "@type": "Question",
        name: "Recebo certificado ao final?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sim! Ao concluir todas as aulas e atividades, você receberá um certificado digital que comprova sua participação no curso.",
        },
      },
    ],
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Andreia Viana",
    jobTitle: "Psicanalista",
    description:
      "Psicanalista com mais de 15 anos de experiência em clínica e ensino de psicanálise.",
    knowsAbout: ["Psicanálise", "Psicologia", "Autoconhecimento"],
  };

  return (
    <>
      <Script
        id="course-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <main className="flex min-h-screen flex-col">
        <Hero />
        <ParaQuem />
        <OQueVoceVaiAprender />
        <Beneficios />
        <Depoimentos />
        <QuemE />
        <Metodologia />
        <Bonus />
        <Garantia />
        <Oferta />

        {/* Seção de Lead Capture */}
        <section className="bg-blue-50 py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
                  Receba informações exclusivas
                </h2>
                <p className="text-lg text-gray-600">
                  Preencha o formulário abaixo e receba conteúdo exclusivo sobre
                  psicanálise e autoconhecimento
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-lg">
                <LeadForm />
              </div>
            </div>
          </div>
        </section>

        <FAQ />

        {/* CTA Final */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-white">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
                Pronto para começar sua transformação?
              </h2>
              <p className="mb-8 text-xl">
                Não perca esta oportunidade única de se conhecer profundamente
              </p>
              <CTAButton
                variant="secondary"
                text="Quero me inscrever agora"
                className="bg-white text-blue-600 hover:bg-gray-100"
              />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
