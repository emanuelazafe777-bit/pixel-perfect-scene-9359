import { articles as rawArticles } from "@/data/articles";
import { categories } from "@/data/categories";
import type { Article, CategorySlug } from "@/data/types";

export const articles: Article[] = [...rawArticles].sort((a, b) => b.date.localeCompare(a.date));

export const PAGE_SIZE = 6;

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function byCategory(slug: CategorySlug): Article[] {
  return articles.filter((a) => a.category === slug);
}

export function availableYears(): string[] {
  return [...new Set(articles.map((a) => a.date.slice(0, 4)))].sort().reverse();
}

export interface NewsFilter {
  q?: string;
  categoria?: string;
  ano?: string;
}

/** Keyword search (accent-insensitive, every word must match) plus category and year filters. */
export function searchArticles(filter: NewsFilter, list: Article[] = articles): Article[] {
  const words = normalize(filter.q ?? "")
    .split(/\s+/)
    .filter(Boolean);
  return list.filter((a) => {
    if (filter.categoria && a.category !== filter.categoria) return false;
    if (filter.ano && a.date.slice(0, 4) !== filter.ano) return false;
    if (words.length === 0) return true;
    const haystack = normalize(
      [a.title, a.summary, a.topic, a.institution, a.country, a.status, ...a.body].join(" "),
    );
    return words.every((w) => haystack.includes(w));
  });
}

export function relatedArticles(article: Article, count = 3): Article[] {
  const same = articles.filter((a) => a.slug !== article.slug && a.category === article.category);
  const sameTopic = same.filter((a) => a.topic === article.topic);
  const rest = same.filter((a) => a.topic !== article.topic);
  return [...sameTopic, ...rest].slice(0, count);
}

/** Newer and older neighbours in the chronological list. */
export function neighbours(article: Article): { newer?: Article; older?: Article } {
  const i = articles.findIndex((a) => a.slug === article.slug);
  const newer = i > 0 ? articles[i - 1] : undefined;
  const older = i >= 0 ? articles[i + 1] : undefined;
  return { ...(newer ? { newer } : {}), ...(older ? { older } : {}) };
}

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}
