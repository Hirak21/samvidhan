"use client";

import { Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t bg-zinc-50 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 font-semibold text-lg mb-3">
              <Scale className="h-5 w-5 text-orange-600" />
              <span>Samvidhan</span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed">{t("footer.tagline")}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3 text-zinc-900">{t("footer.explore")}</h3>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li><Link href="/constitution" className="hover:text-zinc-900 transition-colors">{t("nav.constitution")}</Link></li>
              <li><Link href="/forum" className="hover:text-zinc-900 transition-colors">{t("nav.discuss")}</Link></li>
              <li><Link href="/report" className="hover:text-zinc-900 transition-colors">{t("nav.report")}</Link></li>
              <li><Link href="/rights" className="hover:text-zinc-900 transition-colors">{t("nav.knowYourRights")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3 text-zinc-900">{t("footer.resources")}</h3>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li><a href="https://legislative.gov.in/constitution-of-india/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">Official Constitution ↗</a></li>
              <li><a href="https://nhrc.nic.in/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">NHRC ↗</a></li>
              <li><a href="https://doj.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">Department of Justice ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 sm:mt-10 border-t pt-6 sm:pt-8 text-center text-xs sm:text-sm text-zinc-400">
          <p>This platform is for educational purposes and does not constitute legal advice.</p>
        </div>
      </div>
    </footer>
  );
}
