import Link from "next/link";
import { headers } from "next/headers";
import { isLocale, pathFor } from "@/lib/i18n";
import { t } from "@/lib/copy";
import type { Locale } from "@/lib/types";

export default async function LocaleNotFound() {
  const raw = (await headers()).get("x-locale") || "en";
  const locale: Locale = isLocale(raw) ? raw : "en";

  return (
    <div className="section-light flex min-h-[70vh] flex-col px-6 py-[67px] md:px-12">
      <p className="caption">404</p>
      <h1 className="font-display mt-4 max-w-3xl text-[clamp(32px,10vw,48px)] leading-[0.9] break-words text-balance">
        {t("notFoundTitle", locale)}
      </h1>
      <p className="mt-4 max-w-xl text-[16px] normal-case break-words">
        {t("notFoundBody", locale)}
      </p>
      <div className="mt-10 flex max-w-full flex-wrap gap-3">
        <Link
          href={pathFor(locale, "/destinations")}
          className="outlined-btn active:scale-[0.97]"
        >
          {t("navDestinations", locale)}
        </Link>
        <Link href={pathFor(locale, "/stories")} className="outlined-btn active:scale-[0.97]">
          {t("navStories", locale)}
        </Link>
      </div>
    </div>
  );
}
