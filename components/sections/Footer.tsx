import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 font-bold text-white">Sobre o Curso</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/obrigado" className="hover:text-white">
                  Página de Agradecimento
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/termos" className="hover:text-white">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-white">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Contato</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-white">Informações</h3>
            <p className="text-sm leading-relaxed">
              Este curso oferece conhecimento educacional sobre psicanálise e
              não substitui terapia, tratamento psicológico ou qualquer outro
              tipo de atendimento profissional de saúde mental.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
            <p>
              © {currentYear} Curso de Psicanálise - Andreia Viana. Todos os
              direitos reservados.
            </p>
            <p className="text-xs text-gray-500">
              Conforme a Lei Geral de Proteção de Dados (LGPD - Lei nº
              13.709/2018), seus dados estão protegidos.
            </p>
          </div>

          <div className="mt-6 rounded-lg bg-gray-800 p-4 text-center text-xs text-gray-400">
            <p className="font-semibold text-yellow-400 mb-2">
              ⚠️ Aviso Importante
            </p>
            <p>
              Este curso é de caráter educacional e informativo. Não substitui
              acompanhamento profissional de saúde mental, terapia ou tratamento
              médico. Se você está passando por dificuldades emocionais ou
              psicológicas, recomendamos buscar ajuda de profissionais
              qualificados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
