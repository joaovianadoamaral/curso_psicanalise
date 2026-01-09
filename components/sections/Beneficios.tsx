import { ArrowRight } from "lucide-react";

export function Beneficios() {
  const antes = [
    "Dificuldade para entender suas próprias emoções",
    "Padrões repetitivos que te sabotam",
    "Relações interpessoais conflituosas",
    "Falta de clareza sobre seus objetivos",
  ];

  const depois = [
    "Autoconhecimento profundo e transformador",
    "Habilidade para identificar e quebrar padrões",
    "Relações mais saudáveis e autênticas",
    "Clareza sobre quem você é e o que quer",
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              A transformação que você vai viver
            </h2>
            <p className="text-lg text-gray-600">
              Veja o antes e depois da sua jornada de autoconhecimento
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border-2 border-red-200 bg-red-50 p-8">
              <h3 className="mb-6 text-2xl font-bold text-red-900">Antes</h3>
              <ul className="space-y-4">
                {antes.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <span className="text-red-600">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border-2 border-green-200 bg-green-50 p-8">
              <h3 className="mb-6 text-2xl font-bold text-green-900">
                Depois
              </h3>
              <ul className="space-y-4">
                {depois.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <span className="text-green-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="mb-6 text-xl font-semibold text-gray-900">
              Esta transformação pode começar hoje
            </p>
            <div className="flex items-center justify-center gap-4 text-gray-600">
              <span>De sentimentos confusos</span>
              <ArrowRight className="h-6 w-6" />
              <span className="font-semibold text-blue-600">
                Para autoconhecimento profundo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
