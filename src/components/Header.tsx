"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Scale, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/navigation";
import { locales, type Locale } from "@/navigation";

const localeLabels: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
};

const navLinkKeys = [
  { href: "/constitution", key: "constitution" },
  { href: "/forum", key: "discuss" },
  { href: "/report", key: "report" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (locale: Locale) => {
    router.push(pathname, { locale });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold text-base sm:text-lg shrink-0">
          <Scale className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
          <span>Samvidhan</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/rights" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            {t("knowYourRights")}
          </Link>
          {navLinkKeys.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="relative group">
            <button
              className="flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-50 transition-colors"
              aria-label="Select language"
            >
              <Globe className="h-4 w-4" />
              <span>{localeLabels[currentLocale]}</span>
            </button>
            <div className="absolute right-0 mt-1 w-32 rounded-lg border bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              {locales.map((locale) => (
                <button
                  key={locale}
                  onClick={() => switchLocale(locale)}
                  className={`block w-full px-4 py-2 text-left text-sm hover:bg-zinc-50 first:rounded-t-lg last:rounded-b-lg ${
                    locale === currentLocale ? "font-semibold text-orange-600" : "text-zinc-700"
                  }`}
                >
                  {localeLabels[locale]}
                </button>
              ))}
            </div>
          </div>

          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-600 truncate max-w-[120px]">{session.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="text-sm text-zinc-500 hover:text-zinc-900 shrink-0"
              >
                {t("signOut")}
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn()}
              className="rounded-full bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700 transition-colors"
            >
              {t("signIn")}
            </button>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 -mr-2"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
          <Link
            href="/rights"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-medium text-zinc-600 hover:text-zinc-900 py-2"
          >
            {t("knowYourRights")}
          </Link>
          {navLinkKeys.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-zinc-600 hover:text-zinc-900 py-2"
            >
              {t(link.key)}
            </Link>
          ))}
          <hr className="my-3" />
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Language</p>
          <div className="flex gap-2">
            {locales.map((locale) => (
              <button
                key={locale}
                onClick={() => switchLocale(locale)}
                className={`rounded-full border px-4 py-1.5 text-sm ${
                  locale === currentLocale
                    ? "bg-orange-100 border-orange-300 text-orange-700 font-medium"
                    : "text-zinc-600 border-zinc-300"
                }`}
              >
                {localeLabels[locale]}
              </button>
            ))}
          </div>
          <hr className="my-3" />
          {session ? (
            <div className="space-y-2">
              <p className="text-sm text-zinc-500">Signed in as <span className="font-medium text-zinc-700">{session.user?.name}</span></p>
              <button
                onClick={() => signOut()}
                className="w-full rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700"
              >
                {t("signOut")}
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn()}
              className="w-full rounded-full bg-orange-600 px-4 py-2.5 text-sm font-medium text-white"
            >
              {t("signIn")}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
