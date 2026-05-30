import { useTranslations } from "next-intl";

export default function LocaleNotFound() {
  const t = useTranslations("common");

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 sm:py-32 text-center">
      <h1 className="text-6xl sm:text-7xl font-bold text-zinc-200 mb-4">404</h1>
      <h2 className="text-xl font-semibold text-zinc-900 mb-2">
        {t("notFound")}
      </h2>
      <p className="text-zinc-500 text-sm">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
    </div>
  );
}
