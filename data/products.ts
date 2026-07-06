export type Product = {
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    title: "Sapinho aventureiro",
    category: "Amigurumi personalizado",
    description:
      "Peça divertida com jardineira, estrela e detalhes delicados para presentear com aquele efeito: 'não acredito que é feito à mão'.",
    image: "/images/amigurumi-sapo.jpeg",
    alt: "Amigurumi de sapinho verde com jardineira azul e estrela amarela"
  },
  {
    title: "Ursinho clássico",
    category: "Linha infantil",
    description:
      "Ursinho em crochê com acabamento macio, visual afetivo e carinha simpática. Um queridinho para enxoval e decoração.",
    image: "/images/amigurumi-urso.jpeg",
    alt: "Amigurumi de ursinho amarelo com blusa vermelha"
  },
  {
    title: "Porquinha charmosa",
    category: "Personagens fofos",
    description:
      "Porquinha em tons suaves com vestidinho rosa. Delicada, alegre e perfeita para lembranças especiais.",
    image: "/images/amigurumi-porquinho.jpeg",
    alt: "Amigurumi de porquinha rosa com vestido listrado"
  }
];
