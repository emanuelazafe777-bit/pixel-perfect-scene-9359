import type { ImageKey } from "./images";

export type CategorySlug =
  | "cirurgias-e-procedimentos"
  | "inovacoes-medicas"
  | "pesquisas-e-descobertas"
  | "tecnologia-hospitalar"
  | "medicina-do-futuro";

export type Stage = "laboratorio" | "animais" | "humanos-inicial" | "ensaio-clinico" | "aprovado";

export interface Source {
  label: string;
  publisher: string;
  url: string;
}

export interface Surgery {
  procedure: string;
  hospital: string;
  technology: string;
  goal: string;
  results: string;
  importance: string;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  category: CategorySlug;
  topic: string;
  /** ISO date (YYYY-MM-DD) of the original publication or announcement. */
  date: string;
  institution: string;
  country: string;
  stage: Stage;
  image: ImageKey | null;
  body: string[];
  status: string;
  sources: Source[];
  surgery?: Surgery;
  editorPick?: boolean;
}
