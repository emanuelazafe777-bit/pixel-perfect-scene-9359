import type { CategorySlug, Stage } from "./types";

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  topics: string[];
  pubmedTerm: string;
}

export const categories: Category[] = [
  {
    slug: "cirurgias-e-procedimentos",
    name: "Cirurgias e Procedimentos",
    short: "Cirurgias",
    description:
      "Cirurgias robóticas, técnicas minimamente invasivas, transplantes e procedimentos experimentais realizados em hospitais de referência.",
    topics: [
      "Cirurgias robóticas",
      "Cirurgias minimamente invasivas",
      "Transplantes",
      "Novas técnicas cirúrgicas",
      "Cirurgias experimentais",
      "Equipamentos cirúrgicos modernos",
    ],
    pubmedTerm: "robotic surgical procedures[MeSH Terms] AND transplantation",
  },
  {
    slug: "inovacoes-medicas",
    name: "Inovações Médicas",
    short: "Inovações",
    description:
      "Próteses biônicas, órgãos artificiais, medicina regenerativa e dispositivos médicos que estão chegando aos primeiros pacientes.",
    topics: [
      "Próteses biônicas",
      "Órgãos artificiais",
      "Impressão 3D de tecidos",
      "Nanomedicina",
      "Medicina regenerativa",
      "Dispositivos médicos inteligentes",
    ],
    pubmedTerm: "regenerative medicine[MeSH Terms] OR artificial organs[MeSH Terms]",
  },
  {
    slug: "pesquisas-e-descobertas",
    name: "Pesquisas e Descobertas",
    short: "Pesquisas",
    description:
      "Novos tratamentos, terapias genéticas, biotecnologia e resultados de ensaios clínicos, sempre com o estágio da evidência indicado.",
    topics: [
      "Novos tratamentos",
      "Terapias genéticas",
      "Biotecnologia",
      "Ensaios clínicos",
      "Pesquisas sobre doenças",
      "Descobertas científicas",
    ],
    pubmedTerm: "gene editing[MeSH Terms] AND clinical trial[Publication Type]",
  },
  {
    slug: "tecnologia-hospitalar",
    name: "Tecnologia Hospitalar",
    short: "Tecnologia hospitalar",
    description:
      "Inteligência artificial, diagnósticos automatizados, equipamentos de imagem e monitoramento inteligente de pacientes.",
    topics: [
      "Inteligência artificial na medicina",
      "Robôs hospitalares",
      "Diagnósticos automatizados",
      "Equipamentos de imagem",
      "Monitoramento inteligente de pacientes",
    ],
    pubmedTerm: "artificial intelligence[MeSH Terms] AND diagnosis",
  },
  {
    slug: "medicina-do-futuro",
    name: "Medicina do Futuro",
    short: "Medicina do futuro",
    description:
      "Tecnologias experimentais, medicina personalizada, interfaces cérebro-computador e novos métodos de diagnóstico em desenvolvimento.",
    topics: [
      "Tecnologias experimentais",
      "Medicina personalizada",
      "Interfaces cérebro-computador",
      "Novos métodos de diagnóstico",
      "Projetos médicos em desenvolvimento",
    ],
    pubmedTerm: "brain-computer interfaces[MeSH Terms]",
  },
];

export const stageInfo: Record<Stage, { label: string; description: string }> = {
  laboratorio: {
    label: "Pesquisa laboratorial",
    description: "Resultado obtido em laboratório ou em modelo computacional. Ainda não foi testado em pacientes.",
  },
  animais: {
    label: "Testes em animais",
    description: "Resultado obtido em animais. Não há garantia de que se repita em humanos.",
  },
  "humanos-inicial": {
    label: "Primeiros casos em humanos",
    description: "Caso isolado ou estudo inicial com poucas pessoas. Não é um tratamento de rotina.",
  },
  "ensaio-clinico": {
    label: "Ensaio clínico em humanos",
    description: "Resultado de estudo clínico. Pode ainda depender de confirmação e de aprovação regulatória.",
  },
  aprovado: {
    label: "Aprovado ou recomendado",
    description: "Aprovado ou recomendado por uma autoridade de saúde. A disponibilidade varia conforme o país.",
  },
};
