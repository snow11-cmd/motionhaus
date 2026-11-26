"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { getUi, type Locale } from "@/lib/i18n";
import { ArrowUpRight, CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { LanguageToggle } from "./language-toggle";
import { useLocale } from "./locale-provider";
import { SearchDialog } from "./search-dialog";
import { useAuth } from "./auth-provider";

const ribbonCopy: Record<Locale, string[]> = {
  en: [
    "Available for 2026 projects",
    "Five fixed starting points",
    "Independent studio / Algiers",
    "Preview the real page",
  ],
  ar: [
    "متاح لمشاريع 2026",
    "خمس نقاط بداية ثابتة",
    "استوديو مستقل / الجزائر",
    "شاهد الصفحة الحقيقية",
  ],
};

export function SiteHeader() {
  const pathname = usePathname();
  const locale = useLocale();
  const copy = getUi(locale);
  const { user, loading } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/templates", label: copy.nav.work },
    { href: "/pricing", label: copy.nav.pricing },
    { href: "/about", label: copy.nav.studio },
    { href: "/journal", label: copy.nav.journal },
    ...(user ? [{ href: "/favorites", label: copy.nav.saved }] : []),
  ];

  const closeSearch = useCallback(() => setSearchOpen(false), [setSearchOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="sh-ribbon">
        <div className="sh-ribbon-track" aria-hidden="true">
          {[...ribbonCopy[locale], ...ribbonCopy[locale]].map((item, index) => (
            <span className="sh-ribbon-item" key={`${item}-${index}`}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <header className="sh-header">
        <div className="sh-header-inner">
          <Link className="sh-brand" href="/" aria-label={copy.common.home}>
            <span className="sh-brand-mark">A</span>
            <span className="sh-brand-word">abdolabs</span>
            <span className="sh-brand-reg" aria-hidden="true">
              ®
            </span>
          </Link>

          <nav className="sh-nav" aria-label={copy.nav.label}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? "is-active" : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <span className="sh-nav-tag">
              {locale === "ar" ? "جديد" : "NEW"}
            </span>
          </nav>

          <div className="sh-header-actions">
            <button
              type="button"
              className="sh-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label={copy.nav.searchLabel}
            >
              <SearchIcon />
              <span>{copy.nav.search}</span>
              <kbd>⌘K</kbd>
            </button>

            <LanguageToggle />

            <Link className="sh-header-cta" href="/pricing">
              {copy.nav.startProject}
              <ArrowUpRight />
            </Link>

            <button
              type="button"
              className="sh-menu-trigger"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="mh-mobile-menu" id="mobile-menu">
          <div className="mh-mobile-menu-inner">
            <div className="mh-mobile-menu-label">{copy.nav.menuIndex}</div>
            <nav aria-label={copy.nav.mobileLabel}>
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mh-mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                  <ArrowUpRight />
                </Link>
              ))}
            </nav>
            <div className="mh-mobile-menu-foot">
              <button
                type="button"
                className="mh-mobile-search"
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
              >
                <SearchIcon />
                {copy.nav.searchLabel}
              </button>
              {!loading && user ? (
                <Link
                  className="mh-button mh-button--ghost"
                  href="/account"
                  onClick={() => setMenuOpen(false)}
                >
                  {copy.nav.account}
                  <ArrowUpRight />
                </Link>
              ) : null}
              <Link
                className="mh-button"
                href="/pricing"
                onClick={() => setMenuOpen(false)}
              >
                {copy.nav.startProject}
                <ArrowUpRight />
              </Link>
              <span>{copy.nav.footerNote}</span>
            </div>
          </div>
        </div>
      ) : null}

      {searchOpen ? <SearchDialog open onClose={closeSearch} /> : null}
    </>
  );
}
