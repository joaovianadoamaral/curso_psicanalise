import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Uso | Curso de Psicanálise",
  description:
    "Termos de Uso do Curso de Psicanálise - Andreia Viana. Conheça as condições de uso do site e do curso.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermosPage() {
  return (
    <main className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-gray-900">
            Termos de Uso
          </h1>

          <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
            <p className="text-sm text-gray-500">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                1. Aceitação dos Termos
              </h2>
              <p>
                Ao acessar e utilizar este site, você concorda em cumprir e
                estar vinculado aos seguintes Termos de Uso. Se você não
                concorda com alguma parte destes termos, não deve utilizar o
                site.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                2. Descrição do Serviço
              </h2>
              <p>
                Este site oferece um curso online de psicanálise ministrado por
                Andreia Viana. O curso é de caráter educacional e informativo,
                oferecendo conhecimento sobre psicanálise para fins de
                autoconhecimento e formação complementar.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                3. Elegibilidade
              </h2>
              <p>
                Para utilizar este site e se inscrever no curso, você deve ter
                pelo menos 18 anos de idade ou ter o consentimento de um
                responsável legal. Ao se inscrever, você declara e garante que
                atende a estes requisitos.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                4. Inscrição e Pagamento
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  O pagamento é processado através de plataformas terceirizadas
                  (Kiwify ou Hotmart)
                </li>
                <li>
                  Os preços são informados em Reais (BRL) e podem ser alterados
                  sem aviso prévio
                </li>
                <li>
                  Após a confirmação do pagamento, o acesso ao curso é liberado
                  imediatamente
                </li>
                <li>
                  O acesso é pessoal e intransferível, sendo proibido
                  compartilhar login com terceiros
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                5. Garantia e Reembolso
              </h2>
              <p>
                Oferecemos garantia incondicional de 7 dias. Se você não estiver
                satisfeito com o curso, pode solicitar reembolso total dentro
                deste prazo, sem perguntas ou complicações. O reembolso será
                processado conforme as políticas da plataforma de pagamento
                utilizada.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                6. Propriedade Intelectual
              </h2>
              <p>
                Todo o conteúdo do curso, incluindo vídeos, textos, materiais
                em PDF e outros recursos, é de propriedade exclusiva de Andreia
                Viana ou de seus licenciadores. É proibido:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Reproduzir, distribuir ou compartilhar o conteúdo</li>
                <li>
                  Fazer download não autorizado de vídeos ou materiais
                </li>
                <li>
                  Usar o conteúdo para fins comerciais sem autorização
                </li>
                <li>
                  Revender ou disponibilizar o curso para terceiros
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                7. Limitações e Isenções
              </h2>
              <p>
                <strong>Importante:</strong> Este curso oferece conhecimento
                educacional sobre psicanálise e não substitui:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Formação acadêmica em Psicologia ou áreas relacionadas</li>
                <li>
                  Terapia, tratamento psicológico ou qualquer tipo de
                  atendimento profissional de saúde mental
                </li>
                <li>
                  Credenciais profissionais para exercer a psicanálise
                  clinicamente
                </li>
              </ul>
              <p className="mt-4">
                O curso é oferecido "como está", sem garantias expressas ou
                implícitas. Não nos responsabilizamos por decisões tomadas com
                base no conteúdo do curso.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                8. Conduta do Usuário
              </h2>
              <p>Você concorda em:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Usar o site e o curso apenas para fins legais e educacionais
                </li>
                <li>
                  Não compartilhar seu acesso com terceiros
                </li>
                <li>
                  Respeitar os direitos de propriedade intelectual
                </li>
                <li>
                  Não utilizar o conteúdo de forma que viole leis ou direitos
                  de terceiros
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                9. Cancelamento e Encerramento
              </h2>
              <p>
                Reservamo-nos o direito de cancelar ou suspender o acesso de
                qualquer usuário que viole estes Termos de Uso, sem direito a
                reembolso após o período de garantia.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                10. Modificações dos Termos
              </h2>
              <p>
                Podemos modificar estes Termos de Uso a qualquer momento. As
                alterações entrarão em vigor imediatamente após a publicação no
                site. É sua responsabilidade revisar periodicamente estes
                termos.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                11. Lei Aplicável
              </h2>
              <p>
                Estes Termos de Uso são regidos pelas leis brasileiras. Qualquer
                disputa será resolvida nos tribunais competentes do Brasil.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                12. Contato
              </h2>
              <p>
                Se você tiver dúvidas sobre estes Termos de Uso, entre em
                contato conosco através do WhatsApp ou e-mail informado no site.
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
