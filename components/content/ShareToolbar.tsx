"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/copy";

function isAbortError(error: unknown): boolean {
  return (
    (error instanceof DOMException && error.name === "AbortError") ||
    (typeof error === "object" &&
      error !== null &&
      "name" in error &&
      (error as { name: string }).name === "AbortError")
  );
}

export function ShareToolbar({ title, locale }: { title: string; locale: Locale }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function scheduleReset() {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setStatus("idle");
      resetTimerRef.current = null;
    }, 2000);
  }

  async function share() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (isAbortError(error)) return;
        /* fall through to clipboard */
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    scheduleReset();
  }

  const label =
    status === "copied" ? t("copied", locale) : status === "failed" ? t("copyFailed", locale) : t("share", locale);

  const announcement =
    status === "copied" ? t("copied", locale) : status === "failed" ? t("copyFailed", locale) : "";

  return (
    <span className="inline-flex">
      <button
        type="button"
        className="outlined-btn transition-transform duration-150 ease-out active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
        onClick={share}
      >
        {label}
      </button>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </span>
  );
}
