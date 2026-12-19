"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Currency, Locale } from "@/lib/types";
import { pathFor, switchLocalePath } from "@/lib/i18n";
import { t } from "@/lib/copy";
import { OutlinedButton } from "@/components/ui/OutlinedButton";
import { useCurrency } from "@/lib/currency-context";

const OPEN_MS = 220;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ locale, dark = false }: { locale: Locale; dark?: boolean }) {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const menuId = useId();
  const headerRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const closingRef = useRef(false);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open || visible) {
      setOpen(false);
      setVisible(false);
    }
  }

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const closeMenu = useCallback(() => {
    if (!open || closingRef.current) return;
    closingRef.current = true;
    setVisible(false);
    const finish = () => {
      setOpen(false);
      closingRef.current = false;
      toggleRef.current?.focus();
    };
    if (reduceMotion) {
      finish();
      return;
    }
    window.setTimeout(finish, OPEN_MS);
  }, [open, reduceMotion]);

  const openMenu = useCallback(() => {
    closingRef.current = false;
    setOpen(true);
    if (reduceMotion) {
      setVisible(true);
      return;
    }
    setVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
  }, [reduceMotion]);

  const toggleMenu = useCallback(() => {
    if (open) closeMenu();
    else openMenu();
  }, [closeMenu, open, openMenu]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    };

    const onPointerDown = (event: MouseEvent | PointerEvent) => {
      const target = event.target as Node | null;
      if (!target || !headerRef.current) return;
      if (!headerRef.current.contains(target)) closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [closeMenu, open]);

  const tone = dark ? "text-highlighter-mint" : "text-forest-charcoal";
  const links = [
    { href: pathFor(locale, "/destinations"), label: t("navDestinations", locale) },
    { href: pathFor(locale, "/stories"), label: t("navStories", locale) },
    { href: pathFor(locale, "/trips"), label: t("navTrips", locale) },
    { href: pathFor(locale, "/guides"), label: t("navGuides", locale) },
    { href: pathFor(locale, "/bookmarks"), label: t("navBookmarks", locale) },
    { href: pathFor(locale, "/search"), label: t("navSearch", locale) },
  ];

  const duration = reduceMotion ? "0ms" : `${OPEN_MS}ms`;
  const menuLabel = open ? t("navCloseMenu", locale) : t("navMenu", locale);

  return (
    <header
      ref={headerRef}
      className={`relative z-30 flex items-start justify-between gap-3 px-6 py-6 sm:gap-6 md:px-12 ${tone}`}
    >
      <Link
        href={pathFor(locale, "/")}
        className="min-w-0 shrink font-display text-[28px] leading-[0.9] sm:text-[40px]"
      >
        Sahani.KE
      </Link>
      <div className="flex shrink-0 flex-nowrap items-center justify-end gap-2 sm:gap-3">
        <nav className="hidden items-center gap-4 lg:flex" aria-label={t("navMenu", locale)}>
          {links.map((l) => {
            const active = isActivePath(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className="caption"
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="caption flex items-center gap-2">
          <Link
            href={switchLocalePath(pathname, "en")}
            hrefLang="en"
            aria-current={locale === "en" ? "page" : undefined}
          >
            EN
          </Link>
          <span aria-hidden>·</span>
          <Link
            href={switchLocalePath(pathname, "ar")}
            hrefLang="ar"
            aria-current={locale === "ar" ? "page" : undefined}
          >
            AR
          </Link>
          <span className="mx-1" aria-hidden>
            /
          </span>
          {(["USD", "KES"] as Currency[]).map((c, i) => (
            <span key={c}>
              {i > 0 ? <span aria-hidden> · </span> : null}
              <button
                type="button"
                onClick={() => setCurrency(c)}
                className={currency === c ? "font-bold" : ""}
                aria-pressed={currency === c}
              >
                {c}
              </button>
            </span>
          ))}
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="outlined-btn lg:hidden"
          onClick={toggleMenu}
          aria-expanded={open}
          aria-controls={menuId}
        >
          {menuLabel}
        </button>
        <OutlinedButton href={`${pathFor(locale, "/")}#atlas`}>{t("navAtlas", locale)}</OutlinedButton>
      </div>
      {open ? (
        <nav
          id={menuId}
          className="absolute top-full right-6 left-6 z-40 border border-current bg-topo-gray p-4 text-forest-charcoal lg:hidden"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translate3d(0,0,0) scale(1)" : "translate3d(0,-8px,0) scale(0.98)",
            transformOrigin: locale === "ar" ? "top left" : "top right",
            transitionProperty: "opacity, transform",
            transitionDuration: duration,
            transitionTimingFunction: EASE_OUT,
            willChange: "opacity, transform",
            pointerEvents: visible ? "auto" : "none",
          }}
          aria-label={t("navMenu", locale)}
        >
          {links.map((l) => {
            const active = isActivePath(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className="caption block py-2"
                aria-current={active ? "page" : undefined}
                onClick={closeMenu}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
