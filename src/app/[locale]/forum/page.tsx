import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { MessageCircle, Plus } from "lucide-react";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: "forum" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function ForumPage() {
  const t = useTranslations("forum");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <MessageCircle className="h-8 w-8 text-green-600" />
            <h1 className="text-3xl font-bold text-zinc-900">{t("title")}</h1>
          </div>
          <p className="text-zinc-600">{t("description")}</p>
        </div>
        <Link
          href="/forum/new"
          className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          {t("newDiscussion")}
        </Link>
      </div>

      <div className="rounded-lg border bg-zinc-50 p-12 text-center">
        <MessageCircle className="h-12 w-12 text-zinc-300 mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-zinc-700 mb-2">
          {t("noDiscussions")}
        </h2>
        <p className="text-sm text-zinc-500 mb-6">{t("beFirst")}</p>
        <Link
          href="/forum/new"
          className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          {t("startDiscussion")}
        </Link>
      </div>
    </div>
  );
}
