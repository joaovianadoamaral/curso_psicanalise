import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Curso de Psicanálise",
  description:
    "Política de Privacidade do Curso de Psicanálise - Andreia Viana. Conheça como tratamos seus dados pessoais.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacidadePage() {
  return (
    <main className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-gray-900">
            Política de Privacidade
          </h1>

          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <p className="text-sm text-gray-500">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                1. Introdução
              </h2>
              <p>
                Esta Política de Privacidade descreve como coletamos, usamos e
                protegemos suas informações pessoais quando você utiliza nosso
                site e serviços. Respeitamos sua privacidade e nos comprometemos
                a proteger seus dados pessoais de acordo com a Lei Geral de
                Proteção de Dados (LGPD - Lei nº 13.709/2018).
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                2. Informações que Coletamos
              </h2>
              <p>Coletamos as seguintes informações:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Dados de identificação:</strong> Nome completo, e-mail,
                  número de telefone/WhatsApp (quando fornecido)
                </li>
                <li>
                  <strong>Dados de navegação:</strong> Endereço IP, tipo de
                  navegador, páginas visitadas, tempo de permanência
                </li>
                <li>
                  <strong>Dados de marketing:</strong> UTMs (utm_source,
                  utm_medium, utm_campaign, etc.) para análise de origem de
                  tráfego
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                3. Como Utilizamos suas Informações
              </h2>
              <p>Utilizamos suas informações para:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Enviar informações sobre o curso e conteúdo relacionado
                </li>
                <li>
                  Responder suas solicitações e dúvidas via WhatsApp ou e-mail
                </li>
                <li>Melhorar nossos serviços e experiência do usuário</li>
                <li>
                  Realizar análises estatísticas e de marketing (Google Tag
                  Manager, Meta Pixel)
                </li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                4. Compartilhamento de Dados
              </h2>
              <p>
                Não vendemos seus dados pessoais. Podemos compartilhar suas
                informações apenas com:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Provedores de serviços:</strong> Plataformas de
                  e-mail marketing (Brevo, MailerLite), quando integrado
                </li>
                <li>
                  <strong>Plataformas de análise:</strong> Google Tag Manager,
                  Google Analytics, Meta Pixel (para análise de tráfego)
                </li>
                <li>
                  <strong>Autoridades legais:</strong> Quando exigido por lei
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                5. Segurança dos Dados
              </h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais
                para proteger seus dados pessoais contra acesso não autorizado,
                alteração, divulgação ou destruição.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                6. Seus Direitos (LGPD)
              </h2>
              <p>Você tem direito a:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Acesso:</strong> Solicitar informações sobre seus
                  dados
                </li>
                <li>
                  <strong>Correção:</strong> Solicitar correção de dados
                  incompletos ou inexatos
                </li>
                <li>
                  <strong>Exclusão:</strong> Solicitar exclusão de seus dados
                </li>
                <li>
                  <strong>Portabilidade:</strong> Solicitar portabilidade dos
                  seus dados
                </li>
                <li>
                  <strong>Revogação:</strong> Revogar consentimento a qualquer
                  momento
                </li>
              </ul>
              <p className="mt-4">
                Para exercer seus direitos, entre em contato conosco através do
                e-mail ou WhatsApp informado no site.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                7. Cookies e Tecnologias Similares
              </h2>
              <p>
                Utilizamos cookies e tecnologias similares para melhorar sua
                experiência, analisar tráfego e personalizar conteúdo. Você pode
                configurar seu navegador para recusar cookies, mas isso pode
                afetar algumas funcionalidades do site.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                8. Retenção de Dados
              </h2>
              <p>
                Mantemos seus dados pessoais apenas pelo tempo necessário para
                cumprir as finalidades descritas nesta política, ou conforme
                exigido por lei.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                9. Alterações nesta Política
              </h2>
              <p>
                Podemos atualizar esta Política de Privacidade periodicamente.
                Recomendamos que você revise esta página regularmente para se
                manter informado sobre como protegemos seus dados.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                10. Contato
              </h2>
              <p>
                Se você tiver dúvidas sobre esta Política de Privacidade ou
                sobre como tratamos seus dados, entre em contato conosco através
                do WhatsApp ou e-mail informado no site.
              </p>
            </section>
          </div>

          <div className="mt-12 text-center">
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
