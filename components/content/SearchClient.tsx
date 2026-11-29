"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/types";
import { localize, pathFor } from "@/lib/i18n";
import { t } from "@/lib/copy";

type Hit = { slug: string; title?: { en: string; ar: string }; name?: { en: string; ar: string } };

type Results = {
  stories: Hit[];
  destinations: Hit[];
  trips: Hit[];
  guides: Hit[];
};

function isAbortError(error: unknown): boolean {
  return (
    (error instanceof DOMException && error.name === "AbortError") ||
    (typeof error === "object" &&
      error !== null &&
      "name" in error &&
      (error as { name: string }).name === "AbortError")
  );
}

export function SearchClient({ locale, initialQuery }: { locale: Locale; initialQuery: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(initialQuery);
  const [results, setResults] = useState<Results | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const trimmed = q.trim();
    const nextUrl = trimmed ? `${pathname}?q=${encodeURIComponent(trimmed)}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [q, pathname, router]);

  useEffect(() => {
    const controller = new AbortController();
    const handle = window.setTimeout(async () => {
      if (!q.trim()) {
        setResults(null);
        setLoading(false);
        setError(false);
        return;
      }

      setLoading(true);
      setError(false);

      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&lang=${locale}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Search failed with status ${res.status}`);
        }
        setResults((await res.json()) as Results);
      } catch (err) {
        if (isAbortError(err)) return;
        setResults(null);
        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 180);

    return () => {
      window.clearTimeout(handle);
      controller.abort();
    };
  }, [q, locale, retryCount]);

  const empty =
    results &&
    !results.stories.length &&
    !results.destinations.length &&
    !results.trips.length &&
    !results.guides.length;

  return (
    <div>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("searchPlaceholder", locale)}
        aria-label={t("searchLabel", locale)}
        className="w-full max-w-xl"
        autoFocus
      />
      {loading ? (
        <p className="caption mt-4 opacity-60" aria-live="polite">
          {t("searchLoading", locale)}
        </p>
      ) : null}
      {error ? (
        <div className="mt-6 flex flex-wrap items-center gap-4" role="alert">
          <p className="text-[16px] normal-case">{t("searchError", locale)}</p>
          <button
            type="button"
            className="outlined-btn active:scale-[0.97]"
            onClick={() => setRetryCount((n) => n + 1)}
          >
            {t("searchRetry", locale)}
          </button>
        </div>
      ) : null}
      {empty && !loading && !error ? <p className="mt-8">{t("noResults", locale)}</p> : null}
      {results && !error ? (
        <div className="mt-10 flex flex-col gap-10">
          <Group title={t("navStories", locale)} items={results.stories} href={(s) => pathFor(locale, `/stories/${s.slug}`)} locale={locale} />
          <Group title={t("navDestinations", locale)} items={results.destinations} href={(s) => pathFor(locale, `/destinations/${s.slug}`)} locale={locale} />
          <Group title={t("navTrips", locale)} items={results.trips} href={(s) => pathFor(locale, `/trips/${s.slug}`)} locale={locale} />
          <Group title={t("navGuides", locale)} items={results.guides} href={(s) => pathFor(locale, `/guides/${s.slug}`)} locale={locale} />
        </div>
      ) : null}
    </div>
  );
}

function Group({
  title,
  items,
  href,
  locale,
}: {
  title: string;
  items: Hit[];
  href: (item: Hit) => string;
  locale: Locale;
}) {
  if (!items.length) return null;
  return (
    <section>
      <p className="caption mb-4">{title}</p>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.slug}>
            <Link href={href(item)} className="inline-link">
              {localize(item.title || item.name || { en: item.slug, ar: item.slug }, locale)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
