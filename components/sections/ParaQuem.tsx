import { Users, Heart, GraduationCap, Sparkles } from "lucide-react";

export function ParaQuem() {
  const items = [
    {
      icon: Users,
      title: "Profissionais de saúde",
      description:
        "Psicólogos, terapeutas e profissionais que querem aprofundar seus conhecimentos",
    },
    {
      icon: Heart,
      title: "Quem busca autoconhecimento",
      description:
        "Pessoas que desejam entender melhor suas emoções, traumas e padrões de comportamento",
    },
    {
      icon: GraduationCap,
      title: "Estudantes de psicologia",
      description:
        "Quem está cursando ou quer iniciar estudos na área de saúde mental",
    },
    {
      icon: Sparkles,
      title: "Curiosos sobre a mente humana",
      description:
        "Qualquer pessoa interessada em compreender os mistérios do funcionamento mental",
    },
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
            Para quem é este curso?
          </h2>
          <p className="mb-12 text-lg text-gray-600">
            Este curso foi pensado para pessoas que desejam se aprofundar na
            compreensão da mente humana, seja para uso pessoal ou profissional
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {items.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-center">
                  <div className="rounded-full bg-blue-100 p-4">
                    <item.icon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
