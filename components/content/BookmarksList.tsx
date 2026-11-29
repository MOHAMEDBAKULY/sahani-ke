"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Locale, Localized } from "@/lib/types";
import { localize, pathFor } from "@/lib/i18n";
import { t } from "@/lib/copy";
import { useBookmarks } from "@/lib/bookmarks";

type StoryLite = {
  _id: string;
  slug: string;
  title: Localized;
  excerpt: Localized;
  hero: string;
  destination: Localized;
};

const EXIT_MS = 200;
const EXIT_EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function BookmarksList({ locale, stories }: { locale: Locale; stories: StoryLite[] }) {
  const { ids, ready, remove } = useBookmarks();
  const [exiting, setExiting] = useState<Record<string, boolean>>({});
  const timers = useRef<Record<string, number>>({});

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      Object.values(activeTimers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (!ready) {
    return (
      <ul className="flex flex-col gap-8" aria-busy="true" aria-label={t("navBookmarks", locale)}>
        {[0, 1, 2].map((i) => (
          <li key={i} className="motion-safe:animate-pulse">
            <div className="h-2.5 w-24 bg-sage-stone/25" />
            <div className="mt-3 h-8 max-w-md bg-sage-stone/20 sm:h-10" />
            <div className="mt-3 h-4 max-w-xl bg-sage-stone/15" />
            <div className="mt-2 h-4 max-w-sm bg-sage-stone/10" />
          </li>
        ))}
      </ul>
    );
  }

  const saved = stories.filter((s) => ids.includes(s._id) || exiting[s._id]);

  if (!saved.length) {
    return (
      <div className="max-w-xl">
        <p className="font-display text-[clamp(28px,8vw,40px)] leading-[0.9] break-words text-balance">
          {t("emptyBookmarks", locale)}
        </p>
        <p className="mt-4 text-[16px] normal-case">{t("emptyBookmarksHint", locale)}</p>
        <Link href={pathFor(locale, "/stories")} className="outlined-btn mt-8 inline-flex">
          {t("emptyBookmarksCta", locale)}
        </Link>
      </div>
    );
  }

  function onRemove(id: string) {
    if (exiting[id]) return;

    if (prefersReducedMotion()) {
      remove(id);
      return;
    }

    setExiting((prev) => ({ ...prev, [id]: true }));
    timers.current[id] = window.setTimeout(() => {
      remove(id);
      setExiting((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      delete timers.current[id];
    }, EXIT_MS);
  }

  return (
    <ul className="flex flex-col gap-8">
      {saved.map((s) => {
        const isExiting = Boolean(exiting[s._id]);
        return (
          <li
            key={s._id}
            className="origin-top transition-[opacity,transform] will-change-[opacity,transform]"
            style={{
              opacity: isExiting ? 0 : 1,
              transform: isExiting ? "translateY(-6px) scale(0.98)" : "none",
              transitionDuration: `${EXIT_MS}ms`,
              transitionTimingFunction: EXIT_EASE,
            }}
          >
            <p className="caption">{localize(s.destination, locale)}</p>
            <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <Link
                href={pathFor(locale, `/stories/${s.slug}`)}
                className="min-w-0 font-display text-[clamp(28px,8vw,40px)] leading-[0.9] break-words text-balance sm:flex-1"
              >
                {localize(s.title, locale)}
              </Link>
              <button
                type="button"
                className="outlined-btn w-fit shrink-0 active:scale-[0.97]"
                onClick={() => onRemove(s._id)}
                disabled={isExiting}
                aria-label={`${t("removeBookmark", locale)}: ${localize(s.title, locale)}`}
              >
                {t("removeBookmark", locale)}
              </button>
            </div>
            <p className="mt-2 max-w-xl line-clamp-3 text-[16px] normal-case break-words">
              {localize(s.excerpt, locale)}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
