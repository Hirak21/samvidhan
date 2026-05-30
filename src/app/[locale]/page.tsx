import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { Scale, MessageCircle, ShieldAlert, BookOpen, Shield, ArrowRight } from "lucide-react";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: `${t("hero.title")} ${t("hero.titleHighlight")}`,
    description: t("hero.subtitle"),
  };
}

export default function HomePage() {
  const t = useTranslations("home");

  const features = [
    {
      key: "learn",
      href: "/constitution",
      icon: BookOpen,
      color: "text-blue-600 bg-blue-100",
    },
    {
      key: "rights",
      href: "/rights",
      icon: Shield,
      color: "text-purple-600 bg-purple-100",
    },
    {
      key: "discuss",
      href: "/forum",
      icon: MessageCircle,
      color: "text-green-600 bg-green-100",
    },
    {
      key: "report",
      href: "/report",
      icon: ShieldAlert,
      color: "text-red-600 bg-red-100",
    },
  ];

  const rights = [
    { key: "rightToEquality", articles: "14–18" },
    { key: "rightToFreedom", articles: "19–22" },
    { key: "againstExploitation", articles: "23–24" },
    { key: "freedomOfReligion", articles: "25–28" },
    { key: "culturalRights", articles: "29–30" },
    { key: "constitutionalRemedies", articles: "32" },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50 via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 mb-8">
              <Scale className="h-4 w-4" />
              {t("hero.badge")}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
              {t("hero.title")}{" "}
              <span className="text-orange-600">{t("hero.titleHighlight")}</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600 max-w-2xl mx-auto">
              {t("hero.subtitle")}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/constitution"
                className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 transition-colors"
              >
                {t("hero.exploreCta")}
              </Link>
              <Link
                href="/rights"
                className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 transition-colors"
              >
                {t("hero.rightsCta")}
              </Link>
            </div>
            <div className="mt-4">
              <Link
                href="/forum"
                className="inline-flex items-center gap-1 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                {t("hero.discussCta")} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-shrink-0">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Constitution_of_India.jpg"
                alt="Original Constitution of India"
                className="w-48 sm:w-56 rounded-lg shadow-md object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-1 tracking-tight">
                THE CONSTITUTION OF INDIA
              </h2>
              <div className="w-16 h-0.5 bg-orange-500 mb-4" />
              <div className="text-sm sm:text-base text-zinc-700 leading-relaxed space-y-3 font-serif max-w-3xl">
                <p>
                  WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a{" "}
                  <strong>SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC</strong> and to secure to all its citizens:
                </p>
                <p className="pl-4 border-l-2 border-orange-300 text-zinc-600">
                  <strong>JUSTICE</strong>, social, economic and political;
                </p>
                <p className="pl-4 border-l-2 border-orange-300 text-zinc-600">
                  <strong>LIBERTY</strong> of thought, expression, belief, faith and worship;
                </p>
                <p className="pl-4 border-l-2 border-orange-300 text-zinc-600">
                  <strong>EQUALITY</strong> of status and of opportunity;
                </p>
                <p className="pl-4 border-l-2 border-orange-300 text-zinc-600">
                  and to promote among them all <strong>FRATERNITY</strong> assuring the dignity of the individual and the unity and integrity of the Nation;
                </p>
                <p>
                  IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Link
              key={feature.key}
              href={feature.href}
              className="group rounded-xl border bg-white p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
            >
              <div className={`inline-flex rounded-lg p-3 ${feature.color} mb-4`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                {t(`features.${feature.key}.title`)}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {t(`features.${feature.key}.description`)}
              </p>
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity">
                {t("hero.exploreCta")} <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-zinc-50 border-y">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-zinc-900 mb-6">
              {t("rightsOverview.title")}
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed mb-8">
              {t("rightsOverview.description")}
            </p>
            <div className="grid gap-4 sm:grid-cols-3 text-left">
              {rights.map((item) => (
                <div
                  key={item.key}
                  className="rounded-lg border bg-white p-4 text-center"
                >
                  <div className="text-sm font-semibold text-zinc-900">
                    {t(`rightsOverview.${item.key}`)}
                  </div>
                  <div className="text-xs text-zinc-500 mt-1">
                    {t("rightsOverview.articles")} {item.articles}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 mb-4">
          {t("quote.text")}
        </h2>
        <p className="text-zinc-500">{t("quote.author")}</p>
      </section>
    </div>
  );
}
