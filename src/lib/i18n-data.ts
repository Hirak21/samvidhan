import { constitutionArticles } from "@/data/constitution";
import { constitutionArticlesHi } from "@/data/constitution-hi";
import type { ArticleData } from "@/data/constitution";

export function getArticles(locale: string): ArticleData[] {
  if (locale === "hi") {
    return constitutionArticlesHi as ArticleData[];
  }
  return constitutionArticles;
}

export function getArticle(locale: string, slug: string): ArticleData | undefined {
  const articles = getArticles(locale);
  return articles.find((a) => a.articleNumber === slug);
}

export function getCategories(locale: string): string[] {
  const articles = getArticles(locale);
  return [...new Set(articles.map((a) => a.category))];
}
