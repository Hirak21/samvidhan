import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { getArticles } from "@/lib/i18n-data";
import { Badge } from "@/components/ui/Badge";
import { Shield, ArrowRight } from "lucide-react";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: "rights" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

const scenarios = [
  { id: "arrest", articles: ["22", "21"], icon: "🔒" },
  { id: "discrimination", articles: ["14", "15", "16"], icon: "⚖️" },
  { id: "speech", articles: ["19"], icon: "🗣️" },
  { id: "privacy", articles: ["21"], icon: "🛡️" },
  { id: "forcedLabor", articles: ["23"], icon: "🚫" },
  { id: "religion", articles: ["25", "26"], icon: "🕊️" },
  { id: "education", articles: ["21A"], icon: "📚" },
  { id: "challengeGovt", articles: ["32"], icon: "🏛️" },
];

export default function RightsPage({
  params,
}: {
  params: { locale: string };
}) {
  const t = useTranslations("rights");
  const { locale } = params;
  const articles = getArticles(locale);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-8">
        <Shield className="h-8 w-8 text-orange-600" />
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">{t("title")}</h1>
          <p className="text-zinc-600 mt-1">{t("description")}</p>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-zinc-900 mb-4">
          {t("whatSituation")}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {scenarios.map((item) => (
            <Link
              key={item.id}
              href={`/constitution/${item.articles[0]}`}
              className="group rounded-lg border bg-white p-5 hover:shadow-sm hover:border-orange-200 transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-zinc-900 text-sm mb-1">
                    {t(`scenarios.${item.id}`)}
                  </h3>
                  <p className="text-xs text-zinc-500 line-clamp-2">
                    {t(`scenarios.${item.id}Desc`)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {item.articles.map((art) => (
                      <Badge key={art} variant="orange">
                        {locale === "hi" ? "अनुच्छेद" : "Article"} {art}
                      </Badge>
                    ))}
                    <ArrowRight className="h-3.5 w-3.5 text-orange-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-zinc-900 mb-4">
          {t("allFundamentalRights")}
        </h2>
        <div className="space-y-3">
          {articles
            .filter((a) => a.order > 0)
            .sort((a, b) => a.order - b.order)
            .map((article) => (
              <Link
                key={article.articleNumber}
                href={`/constitution/${article.articleNumber}`}
                className="group flex items-center justify-between rounded-lg border bg-white p-4 hover:shadow-sm hover:border-orange-200 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-orange-600 bg-orange-50 rounded px-1.5 py-0.5">
                      {locale === "hi" ? "अनुच्छेद" : "Article"} {article.articleNumber}
                    </span>
                  </div>
                  <h3 className="font-medium text-zinc-900 text-sm">
                    {article.title}
                  </h3>
                </div>
                <ArrowRight className="h-5 w-5 text-zinc-300 group-hover:text-orange-500 transition-colors flex-shrink-0" />
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
