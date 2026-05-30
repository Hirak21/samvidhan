import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { getArticles, getCategories } from "@/lib/i18n-data";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight, BookOpen } from "lucide-react";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: "constitution" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

const categoryLabels: Record<string, string> = {
  fundamental_rights: "Fundamental Rights",
  directive_principles: "Directive Principles",
  fundamental_duties: "Fundamental Duties",
  other: "Other Provisions",
};

const categoryLabelsHi: Record<string, string> = {
  fundamental_rights: "मौलिक अधिकार",
  directive_principles: "नीति निर्देशक तत्व",
  fundamental_duties: "मूल कर्तव्य",
  other: "अन्य प्रावधान",
};

const categoryColors: Record<string, "orange" | "green" | "blue" | "default"> = {
  fundamental_rights: "orange",
  directive_principles: "green",
  fundamental_duties: "blue",
  other: "default",
};

export default function ConstitutionPage({
  params,
}: {
  params: { locale: string };
}) {
  const t = useTranslations("constitution");
  const { locale } = params;
  const articles = getArticles(locale);
  const categories = getCategories(locale);
  const labels = locale === "hi" ? categoryLabelsHi : categoryLabels;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="h-8 w-8 text-orange-600" />
          <h1 className="text-3xl font-bold text-zinc-900">{t("title")}</h1>
        </div>
        <p className="text-zinc-600 text-lg leading-relaxed">{t("description")}</p>
      </div>

      {categories.map((category) => {
        const categoryArticles = articles
          .filter((a) => a.category === category)
          .sort((a, b) => a.order - b.order);

        return (
          <section key={category} className="mb-12">
            <h2 className="text-xl font-semibold text-zinc-900 mb-4 flex items-center gap-2">
              {labels[category] ?? category}
              <Badge variant={categoryColors[category]}>
                {categoryArticles.length}{" "}
                {categoryArticles.length === 1
                  ? t("articles_one")
                  : t("articles_other")}
              </Badge>
            </h2>
            <div className="space-y-3">
              {categoryArticles.map((article) => (
                <Link
                  key={article.articleNumber}
                  href={`/constitution/${article.articleNumber}`}
                  className="group flex items-center justify-between rounded-lg border bg-white p-4 hover:shadow-sm hover:border-orange-200 transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-medium text-orange-600 bg-orange-50 rounded px-1.5 py-0.5">
                        {locale === "hi" ? "अनुच्छेद" : "Article"} {article.articleNumber}
                      </span>
                      {article.landmarkCases.length > 0 && (
                        <span className="text-xs text-zinc-400">
                          {article.landmarkCases.length}{" "}
                          {article.landmarkCases.length === 1
                            ? t("cases_one")
                            : t("cases_other")}
                        </span>
                      )}
                    </div>
                    <h3 className="font-medium text-zinc-900 group-hover:text-orange-700 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-zinc-500 mt-1 line-clamp-1">
                      {article.explanation}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-zinc-300 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
