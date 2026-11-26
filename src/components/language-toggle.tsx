"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LOCALE_COOKIE, getUi, type Locale } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const copy = getUi(locale);
  const nextLocale: Locale = locale === "ar" ? "en" : "ar";
  const label =
    nextLocale === "ar"
      ? copy.common.switchToArabic
      : copy.common.switchToEnglish;

  const switchLocale = () => {
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = nextLocale;
    document.documentElement.dir = nextLocale === "ar" ? "rtl" : "ltr";
    startTransition(() => router.refresh());
  };

  return (
    <button
      type="button"
      className="mh-lang-toggle"
      onClick={switchLocale}
      aria-label={label}
      title={label}
      disabled={pending}
    >
      <span aria-hidden="true">{locale === "ar" ? "EN" : "ع"}</span>
    </button>
  );
}
