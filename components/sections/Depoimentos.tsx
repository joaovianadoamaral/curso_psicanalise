import { Star, Quote } from "lucide-react";

export function Depoimentos() {
  const depoimentos = [
    {
      nome: "Maria Silva",
      idade: 34,
      ocupacao: "Psicóloga",
      texto: "O curso superou minhas expectativas. A didática da Andreia é incrível e consegui aplicar os conceitos tanto na minha vida pessoal quanto no consultório.",
      estrelas: 5,
    },
    {
      nome: "João Santos",
      idade: 28,
      ocupacao: "Estudante",
      texto: "Finalmente entendi conceitos que sempre me pareceram complexos. A forma como a Andreia explica torna tudo muito claro e acessível.",
      estrelas: 5,
    },
    {
      nome: "Ana Costa",
      idade: 41,
      ocupacao: "Empresária",
      texto: "Este curso mudou minha perspectiva sobre mim mesma. Consegui identificar padrões que me limitavam e comecei um processo de transformação real.",
      estrelas: 5,
    },
    {
      nome: "Carlos Oliveira",
      idade: 36,
      ocupacao: "Terapeuta",
      texto: "Excelente conteúdo e metodologia. Recomendo para todos que querem se aprofundar em psicanálise de forma séria e acessível.",
      estrelas: 5,
    },
  ];

  return (
    <section className="bg-gray-50 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              O que nossos alunos dizem
            </h2>
            <p className="mb-4 text-lg text-gray-600">
              Histórias reais de transformação e aprendizado
            </p>
            <p className="text-sm text-gray-500">
              * Depoimentos são exemplos ilustrativos dos resultados possíveis
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {depoimentos.map((depoimento, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: depoimento.estrelas }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <Quote className="mb-3 h-6 w-6 text-gray-300" />
                <p className="mb-4 text-gray-700">{depoimento.texto}</p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-gray-900">
                    {depoimento.nome}
                  </p>
                  <p className="text-sm text-gray-600">
                    {depoimento.ocupacao} • {depoimento.idade} anos
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
