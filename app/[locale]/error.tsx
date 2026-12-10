"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { t } from "@/lib/copy";
import type { Locale } from "@/lib/types";

export default function LocaleError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const params = useParams();
  const raw = typeof params?.locale === "string" ? params.locale : "en";
  const locale: Locale = isLocale(raw) ? raw : "en";

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section-light flex min-h-[70vh] flex-col px-6 py-[67px] md:px-12">
      <p className="caption">{t("errorTitle", locale)}</p>
      <h1 className="font-display mt-4 max-w-3xl text-[clamp(32px,10vw,48px)] leading-[0.9] break-words text-balance">
        {t("errorBody", locale)}
      </h1>
      <button
        type="button"
        onClick={() => retry()}
        className="outlined-btn mt-10 w-fit active:scale-[0.97]"
      >
        {t("searchRetry", locale)}
      </button>
    </div>
  );
}
