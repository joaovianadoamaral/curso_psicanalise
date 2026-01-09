import { PlayCircle, FileText, Users, MessageCircle } from "lucide-react";

export function Metodologia() {
  const passos = [
    {
      icon: PlayCircle,
      numero: "01",
      titulo: "Aulas em vídeo",
      descricao:
        "Conteúdo completo e didático em vídeo, com explicações claras e exemplos práticos",
    },
    {
      icon: FileText,
      numero: "02",
      titulo: "Material complementar",
      descricao:
        "PDFs, exercícios e leituras recomendadas para aprofundar seu aprendizado",
    },
    {
      icon: Users,
      numero: "03",
      titulo: "Comunidade exclusiva",
      descricao:
        "Acesso a um grupo fechado onde você pode trocar experiências com outros alunos",
    },
    {
      icon: MessageCircle,
      numero: "04",
      titulo: "Suporte especializado",
      descricao:
        "Tire suas dúvidas diretamente com nossa equipe e tenha acompanhamento personalizado",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Como funciona o curso
            </h2>
            <p className="text-lg text-gray-600">
              Uma metodologia pensada para seu aprendizado e crescimento contínuo
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {passos.map((passo, index) => (
              <div
                key={index}
                className="relative rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="rounded-full bg-blue-600 px-4 py-2 text-xl font-bold text-white">
                    {passo.numero}
                  </div>
                  <div className="rounded-lg bg-blue-100 p-3">
                    <passo.icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {passo.titulo}
                </h3>
                <p className="text-gray-600">{passo.descricao}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-lg border-2 border-blue-200 bg-blue-50 p-8 text-center">
            <p className="text-lg font-semibold text-gray-900">
              Acesso vitalício ao conteúdo
            </p>
            <p className="mt-2 text-gray-600">
              Estude no seu ritmo, quando e onde quiser. Todo o material fica
              disponível para sempre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
