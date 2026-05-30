"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { ShieldAlert } from "lucide-react";
import { Link } from "@/navigation";

const rightKeys = ["14-18", "19-22", "23-24", "25-28", "29-30", "32"];

export default function ReportPage() {
  const t = useTranslations("report");
  const { data: session } = useSession();
  const [description, setDescription] = useState("");
  const [selectedRights, setSelectedRights] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleRight = (value: string) => {
    setSelectedRights((prev) =>
      prev.includes(value) ? prev.filter((r) => r !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <ShieldAlert className="h-16 w-16 text-green-600 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">
          {t("submitted")}
        </h1>
        <p className="text-zinc-600 mb-6">{t("submittedDesc")}</p>
        <div className="rounded-lg border bg-zinc-50 p-6 text-left mb-8">
          <h3 className="font-medium text-zinc-900 mb-2">
            {t("emergencyResources")}
          </h3>
          <ul className="space-y-2 text-sm text-zinc-600">
            <li><strong>Women's Helpline:</strong> 1091</li>
            <li><strong>Child Helpline:</strong> 1098</li>
            <li><strong>Cyber Crime:</strong> 1930</li>
            <li><strong>National Human Rights Commission:</strong> 011-23385368</li>
            <li><strong>National Legal Services:</strong> 15100</li>
          </ul>
        </div>
        <Link href="/" className="text-orange-600 hover:underline text-sm">
          {t("backToHome")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3 mb-8">
        <ShieldAlert className="h-8 w-8 text-red-600" />
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">{t("title")}</h1>
          <p className="text-zinc-600 mt-1">{t("description")}</p>
        </div>
      </div>

      {!session && (
        <div className="rounded-lg border bg-amber-50 p-4 mb-6 text-sm text-amber-800">
          {t("signInPrompt")}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-2">
            {t("whichRights")}
          </label>
          <div className="space-y-2">
            {rightKeys.map((key) => (
              <label
                key={key}
                className="flex items-center gap-3 rounded-lg border bg-white p-3 cursor-pointer hover:bg-zinc-50 text-sm"
              >
                <input
                  type="checkbox"
                  checked={selectedRights.includes(key)}
                  onChange={() => toggleRight(key)}
                  className="rounded border-zinc-300"
                />
                {t(`rights.${key}`)}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1">
            {t("describeViolation")}
          </label>
          <textarea
            required
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-y"
          />
        </div>

        <div className="rounded-lg border bg-zinc-50 p-4 text-sm text-zinc-600">
          <p className="font-medium text-zinc-700 mb-1">Disclaimer</p>
          <p>{t("disclaimer")}</p>
        </div>

        <button
          type="submit"
          disabled={!session}
          className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
        >
          {t("submitReport")}
        </button>
      </form>
    </div>
  );
}
