"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./icons";
import { LanguageToggle } from "./language-toggle";
import { useLocale } from "./locale-provider";

const copy: Record<
  Locale,
  {
    brandName: string;
    brandSub: string;
    home: string;
    navLabel: string;
    menuLabel: string;
    openMenu: string;
    closeMenu: string;
    cta: string;
    links: { href: string; label: string }[];
    extraLinks: { href: string; label: string }[];
    contactLabel: string;
  }
> = {
  en: {
    brandName: "Abdo Osmani",
    brandSub: "Web design & development",
    home: "Abdo Osmani — home",
    navLabel: "Main navigation",
    menuLabel: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    cta: "Start a project",
    links: [
      { href: "/work", label: "Work" },
      { href: "/pricing", label: "Pricing" },
      { href: "/about", label: "About" },
    ],
    extraLinks: [{ href: "/cafes", label: "For cafés & restaurants" }],
    contactLabel: "Talk to me directly",
  },
  ar: {
    brandName: "عبدو عثماني",
    brandSub: "تصميم وتطوير مواقع",
    home: "عبدو عثماني — الرئيسية",
    navLabel: "التنقل الرئيسي",
    menuLabel: "تنقل الجوال",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
    cta: "ابدأ مشروعًا",
    links: [
      { href: "/work", label: "الأعمال" },
      { href: "/pricing", label: "الأسعار" },
      { href: "/about", label: "عني" },
    ],
    extraLinks: [{ href: "/cafes", label: "للمقاهي والمطاعم" }],
    contactLabel: "تواصل معي مباشرة",
  },
};

export function SiteHeader() {
  const pathname = usePathname();
  const locale = useLocale();
  const text = copy[locale];
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // Standalone demo routes render without the portfolio header so they can
  // fill an embedded preview frame or open as their own site.
  if (pathname === "/demo" || pathname?.startsWith("/demo/")) return null;

  return (
    <header className="al-header">
      <div className="al-header-inner">
        <Link className="al-brand" href="/" aria-label={text.home}>
          <span className="al-brand-mark" aria-hidden="true">
            A
          </span>
          <span className="al-brand-text">
            <strong>{text.brandName}</strong>
            <small>{text.brandSub}</small>
          </span>
        </Link>

        <nav className="al-nav" aria-label={text.navLabel}>
          {text.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "is-active" : undefined}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="al-header-actions">
          <LanguageToggle />
          <Link className="al-header-cta" href="/#contact">
            {text.cta}
            <ArrowUpRight />
          </Link>
          <button
            type="button"
            className="al-burger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="al-mobile-menu"
            aria-label={menuOpen ? text.closeMenu : text.openMenu}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="al-mobile-menu" id="al-mobile-menu">
          <nav aria-label={text.menuLabel}>
            {text.links.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="al-mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
                <ArrowUpRight />
              </Link>
            ))}
            {text.extraLinks.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="al-mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <span>
                  {String(text.links.length + index + 1).padStart(2, "0")}
                </span>
                {item.label}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
          <div className="al-mobile-menu-foot">
            <span>{text.contactLabel}</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
