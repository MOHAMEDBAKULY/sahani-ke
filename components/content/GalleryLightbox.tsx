"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/copy";

export type GalleryImage = string | { src: string; caption?: string };

type NormalizedImage = { src: string; caption?: string };

const OPEN_MS = 220;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

function normalizeImages(images: GalleryImage[]): NormalizedImage[] {
  return images.map((item) => (typeof item === "string" ? { src: item } : item));
}

function formatCounter(locale: Locale, current: number, total: number): string {
  return t("galleryCounter", locale)
    .replace("{current}", String(current))
    .replace("{total}", String(total));
}

export function GalleryLightbox({
  images,
  locale,
}: {
  images: GalleryImage[];
  locale: Locale;
}) {
  const items = normalizeImages(images);
  const [active, setActive] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerIndex = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const closingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const close = useCallback(() => {
    if (active === null || closingRef.current) return;
    closingRef.current = true;
    setVisible(false);
    const finish = () => {
      setActive(null);
      closingRef.current = false;
      const idx = lastTriggerIndex.current;
      if (idx !== null) triggerRefs.current[idx]?.focus();
    };
    if (reduceMotion) {
      finish();
      return;
    }
    window.setTimeout(finish, OPEN_MS);
  }, [active, reduceMotion]);

  const openAt = useCallback(
    (index: number) => {
      lastTriggerIndex.current = index;
      closingRef.current = false;
      setActive(index);
      if (reduceMotion) {
        setVisible(true);
        return;
      }
      setVisible(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
    },
    [reduceMotion],
  );

  const go = useCallback(
    (delta: number) => {
      if (active === null || items.length < 2) return;
      setActive((prev) => {
        if (prev === null) return prev;
        return (prev + delta + items.length) % items.length;
      });
    },
    [active, items.length],
  );

  useEffect(() => {
    if (active === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(
      () => closeBtnRef.current?.focus(),
      reduceMotion ? 0 : OPEN_MS,
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(locale === "ar" ? 1 : -1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(locale === "ar" ? -1 : 1);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, go, locale, reduceMotion]);

  if (!items.length) return null;

  const current = active !== null ? items[active] : null;
  const counter =
    active !== null ? formatCounter(locale, active + 1, items.length) : "";
  const duration = reduceMotion ? "0ms" : `${OPEN_MS}ms`;
  const prevDelta = locale === "ar" ? 1 : -1;
  const nextDelta = locale === "ar" ? -1 : 1;

  return (
    <section className="px-6 py-[67px] md:px-12">
      <p className="caption mb-6">{t("gallery", locale)}</p>
      <div className="flex flex-wrap gap-6">
        {items.map((item, i) => (
          <button
            key={`${item.src}-${i}`}
            ref={(el) => {
              triggerRefs.current[i] = el;
            }}
            type="button"
            className="relative aspect-[3/2] w-full max-w-sm min-w-0 overflow-hidden transition-transform duration-150 ease-out will-change-transform active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
            onClick={() => openAt(i)}
            aria-label={`${t("gallery", locale)} ${formatCounter(locale, i + 1, items.length)}`}
          >
            <Image
              src={item.src}
              alt={item.caption || ""}
              width={800}
              height={533}
              className="h-full w-full object-cover"
            />
            {item.caption ? (
              <span className="caption absolute inset-x-0 bottom-0 line-clamp-2 bg-carbon-ink/70 px-3 py-2 text-start text-highlighter-mint normal-case break-words">
                {item.caption}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {active !== null && current ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-ink/90 p-4 sm:p-6"
          style={{
            opacity: visible ? 1 : 0,
            transitionProperty: "opacity",
            transitionDuration: duration,
            transitionTimingFunction: EASE_OUT,
          }}
          onClick={close}
        >
          <div
            className="relative flex w-full max-w-5xl min-w-0 flex-col"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translate3d(0,0,0) scale(1)" : "translate3d(0,8px,0) scale(0.98)",
              transitionProperty: "opacity, transform",
              transitionDuration: duration,
              transitionTimingFunction: EASE_OUT,
              willChange: "opacity, transform",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-highlighter-mint">
              <p id={titleId} className="caption min-w-0 tabular-nums">
                {counter}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {items.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="outlined-btn border-highlighter-mint text-highlighter-mint active:scale-[0.97]"
                      onClick={() => go(prevDelta)}
                      aria-label={t("galleryPrev", locale)}
                    >
                      {locale === "ar" ? "→" : "←"}
                    </button>
                    <button
                      type="button"
                      className="outlined-btn border-highlighter-mint text-highlighter-mint active:scale-[0.97]"
                      onClick={() => go(nextDelta)}
                      aria-label={t("galleryNext", locale)}
                    >
                      {locale === "ar" ? "←" : "→"}
                    </button>
                  </>
                ) : null}
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="outlined-btn border-highlighter-mint text-highlighter-mint active:scale-[0.97]"
                  onClick={close}
                >
                  {t("close", locale)}
                </button>
              </div>
            </div>

            <div className="flex min-h-0 items-center justify-center">
              <Image
                src={current.src}
                alt={current.caption || ""}
                width={1600}
                height={1066}
                className="max-h-[min(70vh,720px)] w-auto max-w-full object-contain"
                priority
              />
            </div>

            {current.caption ? (
              <p className="caption mt-4 line-clamp-3 max-w-3xl self-center px-1 text-center text-highlighter-mint normal-case break-words">
                {current.caption}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
