"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/copy";
import { OutlinedButton } from "@/components/ui/OutlinedButton";

const OPEN_MS = 220;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const DISMISSED_KEY = "sahani.newsletter.dismissed";
const DONE_KEY = "sahani.newsletter.done";

export function NewsletterForm({
  locale,
  variant = "inline",
}: {
  locale: Locale;
  variant?: "inline" | "modal";
}) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "success" | "error">("idle");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setMessage("");
    setFeedback("idle");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, language: locale, website: honeypot }),
      });
      const data = (await res.json()) as { success: boolean; message: string };
      if (data.success) {
        setMessage(t("newsletterSuccess", locale));
        setFeedback("success");
        setEmail("");
        sessionStorage.setItem(DONE_KEY, "1");
      } else {
        setMessage(data.message || t("newsletterError", locale));
        setFeedback("error");
      }
    } catch {
      setMessage(t("newsletterError", locale));
      setFeedback("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="sr-only" htmlFor={`email-${variant}`}>
        {t("newsletterPlaceholder", locale)}
      </label>
      <input
        id={`email-${variant}`}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("newsletterPlaceholder", locale)}
        autoComplete="email"
        disabled={pending}
      />
      <input
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />
      <OutlinedButton type="submit" disabled={pending}>
        {pending ? "…" : t("newsletterCta", locale)}
      </OutlinedButton>
      {message ? (
        <p className="caption" role={feedback === "error" ? "alert" : "status"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}

export function NewsletterModal({ locale }: { locale: Locale }) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const closingRef = useRef(false);
  const openDialogRef = useRef<() => void>(() => {});
  const titleId = useId();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const openDialog = useCallback(() => {
    closingRef.current = false;
    setMounted(true);
    if (reduceMotion) {
      setVisible(true);
      return;
    }
    setVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
  }, [reduceMotion]);

  useEffect(() => {
    openDialogRef.current = openDialog;
  }, [openDialog]);

  const closeDialog = useCallback(
    (opts?: { dismiss?: boolean }) => {
      if (!mounted || closingRef.current) return;
      closingRef.current = true;
      if (opts?.dismiss) {
        sessionStorage.setItem(DISMISSED_KEY, "1");
      }
      setVisible(false);
      const finish = () => {
        setMounted(false);
        closingRef.current = false;
        requestAnimationFrame(() => triggerRef.current?.focus());
      };
      if (reduceMotion) {
        finish();
        return;
      }
      window.setTimeout(finish, OPEN_MS);
    },
    [mounted, reduceMotion],
  );

  useEffect(() => {
    if (sessionStorage.getItem(DONE_KEY) || sessionStorage.getItem(DISMISSED_KEY)) return;
    const onHome = /^\/(en|ar)\/?$/.test(window.location.pathname);
    if (!onHome) return;
    const timer = window.setTimeout(() => openDialogRef.current(), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const focusTimer = window.setTimeout(
      () => closeBtnRef.current?.focus(),
      reduceMotion ? 0 : OPEN_MS,
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog({ dismiss: true });
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeDialog, mounted, reduceMotion]);

  const duration = reduceMotion ? "0ms" : `${OPEN_MS}ms`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`caption fixed end-6 bottom-6 z-40 border border-highlighter-mint bg-carbon-ink px-4 py-3 text-highlighter-mint ${
          mounted ? "pointer-events-none invisible" : ""
        }`}
        onClick={openDialog}
        tabIndex={mounted ? -1 : 0}
        aria-hidden={mounted || undefined}
      >
        {t("openNewsletter", locale)}
      </button>

      {mounted ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end bg-carbon-ink/70 p-6 md:p-12"
          style={{
            opacity: visible ? 1 : 0,
            transitionProperty: "opacity",
            transitionDuration: duration,
            transitionTimingFunction: EASE_OUT,
          }}
          onClick={() => closeDialog({ dismiss: true })}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="section-dark w-full max-w-md border border-highlighter-mint p-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible
                ? "translate3d(0,0,0) scale(1)"
                : "translate3d(0,12px,0) scale(0.98)",
              transformOrigin: locale === "ar" ? "bottom left" : "bottom right",
              transitionProperty: "opacity, transform",
              transitionDuration: duration,
              transitionTimingFunction: EASE_OUT,
              willChange: "opacity, transform",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <p id={titleId} className="font-display text-[40px] leading-[0.9]">
                {t("newsletterTitle", locale)}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                className="caption"
                onClick={() => closeDialog({ dismiss: true })}
              >
                {t("close", locale)}
              </button>
            </div>
            <p className="mb-6 text-[12px] normal-case">{t("newsletterBody", locale)}</p>
            <NewsletterForm locale={locale} variant="modal" />
          </div>
        </div>
      ) : null}
    </>
  );
}
