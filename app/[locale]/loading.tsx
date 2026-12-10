import { headers } from "next/headers";
import { isLocale } from "@/lib/i18n";
import { t } from "@/lib/copy";
import type { Locale } from "@/lib/types";

export default async function LocaleLoading() {
  const raw = (await headers()).get("x-locale") || "en";
  const locale: Locale = isLocale(raw) ? raw : "en";

  return (
    <div
      className="section-light min-h-screen"
      aria-busy="true"
      aria-live="polite"
      aria-label={t("loadingLabel", locale)}
    >
      <header className="flex items-start justify-between gap-6 px-6 py-6 md:px-12">
        <div className="h-10 w-36 max-w-[40vw] bg-sage-stone/25 motion-safe:animate-pulse" />
        <div className="hidden gap-3 lg:flex">
          {[72, 56, 48, 52, 64, 48].map((w, i) => (
            <div
              key={i}
              className="h-2.5 bg-sage-stone/20 motion-safe:animate-pulse"
              style={{ width: w }}
            />
          ))}
        </div>
        <div className="h-10 w-24 max-w-[30vw] border border-sage-stone/30 bg-sage-stone/10 motion-safe:animate-pulse lg:w-28" />
      </header>

      <div className="px-6 py-[67px] md:px-12">
        <div className="h-12 w-[min(100%,280px)] bg-sage-stone/25 motion-safe:animate-pulse sm:h-14" />

        <div className="mt-12 flex flex-col gap-14">
          {[0, 1, 2].map((row) => (
            <article
              key={row}
              className={`grid min-w-0 gap-6 md:grid-cols-[minmax(0,280px)_1fr] ${
                row === 1 ? "md:grid-cols-2" : ""
              }`}
            >
              <div className="aspect-[3/2] w-full bg-sage-stone/20 motion-safe:animate-pulse" />
              <div className="flex min-w-0 flex-col justify-end">
                <div className="h-2.5 w-28 max-w-full bg-sage-stone/25 motion-safe:animate-pulse" />
                <div className="mt-3 h-9 w-full max-w-md bg-sage-stone/20 motion-safe:animate-pulse sm:h-10" />
                <div className="mt-4 h-4 w-full max-w-xl bg-sage-stone/15 motion-safe:animate-pulse" />
                <div className="mt-2 h-4 w-2/3 max-w-sm bg-sage-stone/10 motion-safe:animate-pulse" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
