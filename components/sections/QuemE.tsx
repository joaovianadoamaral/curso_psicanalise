export function QuemE() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Quem é Andreia Viana
            </h2>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <div className="mx-auto md:mx-0">
              <div className="h-64 w-64 overflow-hidden rounded-full bg-gray-200 md:h-80 md:w-80">
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 text-6xl font-bold text-blue-600">
                  AV
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <p className="text-lg leading-relaxed text-gray-700">
                Andreia Viana é psicanalista, formada em Psicologia e com
                especialização em Psicanálise. Com mais de 15 anos de experiência
                clínica, dedica sua vida a ajudar pessoas a encontrarem
                autoconhecimento e bem-estar emocional.
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Sua paixão pelo ensino e pela psicanálise a levou a criar este
                curso, que combina rigor teórico com uma abordagem prática e
                acessível. Andreia acredita que o autoconhecimento é a chave para
                uma vida mais plena e autêntica.
              </p>

              <div className="mt-6 space-y-2">
                <h3 className="font-semibold text-gray-900">Formação:</h3>
                <ul className="space-y-1 text-gray-600">
                  <li>• Graduação em Psicologia</li>
                  <li>• Especialização em Psicanálise</li>
                  <li>• Formação em [área complementar]</li>
                  <li>• Membro da [associação profissional]</li>
                </ul>
              </div>

              <div className="mt-6 rounded-lg bg-blue-50 p-4">
                <p className="text-sm italic text-gray-700">
                  "Acredito que todos têm o potencial de se conhecer
                  profundamente e transformar sua vida através do
                  autoconhecimento. Minha missão é facilitar esse caminho."
                </p>
                <p className="mt-2 text-right text-sm font-semibold text-gray-900">
                  — Andreia Viana
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
