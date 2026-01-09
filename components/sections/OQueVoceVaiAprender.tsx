import { BookOpen, Brain, Users, Lightbulb } from "lucide-react";

export function OQueVoceVaiAprender() {
  const modulos = [
    {
      icon: BookOpen,
      title: "Módulo 1: Fundamentos da Psicanálise",
      topics: [
        "História e evolução da psicanálise",
        "Principais teóricos: Freud, Jung, Lacan",
        "Conceitos fundamentais",
      ],
    },
    {
      icon: Brain,
      title: "Módulo 2: O Inconsciente",
      topics: [
        "Como funciona o inconsciente",
        "Mecanismos de defesa",
        "Repressão e manifestações",
      ],
    },
    {
      icon: Users,
      title: "Módulo 3: Relações Humanas",
      topics: [
        "Complexo de Édipo e Electra",
        "Transferência e contratransferência",
        "Relações familiares e sociais",
      ],
    },
    {
      icon: Lightbulb,
      title: "Módulo 4: Prática e Aplicação",
      topics: [
        "Técnicas de escuta analítica",
        "Interpretação de sonhos",
        "Como aplicar na vida cotidiana",
      ],
    },
  ];

  return (
    <section className="bg-gray-50 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              O que você vai aprender
            </h2>
            <p className="text-lg text-gray-600">
              Um conteúdo completo e estruturado para sua jornada de aprendizado
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {modulos.map((modulo, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg bg-purple-100 p-3">
                    <modulo.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {modulo.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {modulo.topics.map((topic, topicIndex) => (
                    <li
                      key={topicIndex}
                      className="flex items-start gap-2 text-gray-600"
                    >
                      <span className="mt-1 text-purple-600">✓</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
