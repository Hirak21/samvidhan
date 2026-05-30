import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { getArticle } from "@/lib/i18n-data";
import { Badge } from "@/components/ui/Badge";
import { ArrowLeft, Scale, BookOpen } from "lucide-react";

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const article = getArticle(locale, slug);
  if (!article) return { title: "Not Found" };

  return {
    title: `Article ${article.articleNumber} — ${article.title}`,
    description: article.explanation,
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string; locale: string };
}) {
  const t = useTranslations("constitution");
  const { slug, locale } = params;
  const article = getArticle(locale, slug);

  if (!article) {
    notFound();
  }

  const parts = article.part?.includes("—")
    ? article.part.split(" — ")
    : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/constitution"
        className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("backToConstitution")}
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="orange">
            {locale === "hi" ? "अनुच्छेद" : "Article"} {article.articleNumber}
          </Badge>
          {parts && <Badge>{parts[1] ?? article.part}</Badge>}
          {article.landmarkCases.length > 0 && (
            <Badge variant="blue">
              {article.landmarkCases.length}{" "}
              {article.landmarkCases.length === 1 ? t("cases_one") : t("cases_other")}
            </Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold text-zinc-900">{article.title}</h1>
      </div>

      <div className="rounded-lg border bg-zinc-50 p-6 mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 mb-3">
          <Scale className="h-4 w-4" />
          {t("constitutionalText")}
        </div>
        <p className="text-zinc-800 leading-relaxed whitespace-pre-line font-serif">
          {article.content}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 mb-3">
          <BookOpen className="h-4 w-4" />
          {t("plainExplanation")}
        </div>
        <p className="text-zinc-700 leading-relaxed">{article.explanation}</p>
      </div>

      {article.landmarkCases.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">
            {t("landmarkCases")}
          </h2>
          <div className="space-y-4">
            {article.landmarkCases.map((case_, idx) => (
              <div key={idx} className="rounded-lg border bg-white p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-zinc-900">{case_.title}</h3>
                  {case_.year && <Badge>{case_.year}</Badge>}
                </div>
                <p className="text-sm text-zinc-600 mb-2">{case_.summary}</p>
                <p className="text-sm text-zinc-500">
                  <span className="font-medium text-zinc-700">{t("impact")}:</span>{" "}
                  {case_.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
