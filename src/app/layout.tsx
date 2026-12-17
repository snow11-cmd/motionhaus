/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata, Viewport } from "next";
import {
  Anton,
  IBM_Plex_Sans_Arabic,
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Noto_Kufi_Arabic,
  Noto_Naskh_Arabic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AuthProvider } from "@/components/auth-provider";
import { FavoritesProvider } from "@/components/favorites-provider";
import { DemoHide } from "@/components/demo-hide";
import { LocaleProvider } from "@/components/locale-provider";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StudioIntro } from "@/components/studio-intro";
import { getLocale } from "@/lib/locale-server";
import "./globals.css";
import "./redesign.css";
import "./scrollhaus.css";
import "./studio.css";
import "./studio-pages.css";
import "./studio-demos.css";
import "./studio-work.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const arabicBody = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic-body",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const arabicDisplay = Noto_Kufi_Arabic({
  variable: "--font-arabic-display",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const arabicSerif = Noto_Naskh_Arabic({
  variable: "--font-arabic-serif",
  subsets: ["arabic"],
  weight: ["400", "500"],
  display: "swap",
});

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  if (locale === "ar") {
    return {
      metadataBase: new URL("https://abdou-labs.vercel.app"),
      title: {
        default: "عبدو عثماني — تصميم وتطوير مواقع للأعمال الصغيرة",
        template: "%s — عبدو عثماني",
      },
      description:
        "عبدو عثماني مصمم ومطوّر مواقع مستقل. مواقع سريعة وواضحة وثنائية اللغة للمقاهي والمطاعم والعيادات والمستشفيات وعلامات الملابس والأعمال الصغيرة — من 400$.",
      keywords: [
        "تصميم مواقع",
        "تصميم مواقع دبي",
        "موقع مقهى",
        "موقع عيادة",
        "تصميم متجر ملابس",
        "مواقع ثنائية اللغة",
        "عبدو عثماني",
        "AbdoLabs",
      ],
      openGraph: {
        title: "عبدو عثماني — تصميم وتطوير مواقع للأعمال الصغيرة",
        description:
          "مواقع سريعة وواضحة وثنائية اللغة للمقاهي والعيادات وعلامات الملابس والأعمال الصغيرة. تصميم وكود من الصفر، من 400$.",
        type: "website",
        locale: "ar_AR",
        images: [
          {
            url: "/work/nahla/hero.jpg",
            width: 1600,
            height: 1067,
            alt: "نهلة كوفي — نموذج موقع مقهى من تصميم عبدو عثماني",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "عبدو عثماني — تصميم وتطوير مواقع للأعمال الصغيرة",
        description:
          "مواقع سريعة وواضحة وثنائية اللغة للمقاهي والعيادات وعلامات الملابس والأعمال الصغيرة. من 400$.",
        images: ["/work/nahla/hero.jpg"],
      },
      alternates: {
        canonical: "/",
        languages: { en: "/", ar: "/" },
      },
    };
  }

  return {
    metadataBase: new URL("https://abdou-labs.vercel.app"),
    title: {
      default: "Abdo Osmani — Web design & development for small businesses",
      template: "%s — Abdo Osmani",
    },
    description:
      "Abdo Osmani is an independent web designer and developer. Fast, clear, bilingual websites for cafés, clinics, clothing labels and small businesses — designed and coded from scratch, from $400.",
    keywords: [
      "web design",
      "web designer Dubai",
      "café website design",
      "clinic website design",
      "fashion website design",
      "freelance web developer",
      "bilingual website",
      "Arabic website design",
      "Abdo Osmani",
      "AbdoLabs",
    ],
    openGraph: {
      title: "Abdo Osmani — Web design & development for small businesses",
      description:
        "Fast, clear, bilingual websites for cafés, clinics, clothing labels and small businesses. Designed and coded from scratch, from $400.",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "/work/nahla/hero.jpg",
          width: 1600,
          height: 1067,
          alt: "Nahla Coffee — café website concept by Abdo Osmani",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Abdo Osmani — Web design & development for small businesses",
      description:
        "Fast, clear, bilingual websites for cafés, clinics, clothing labels and small businesses. From $400.",
      images: ["/work/nahla/hero.jpg"],
    },
    alternates: {
      canonical: "/",
      languages: { en: "/", ar: "/" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f4f0e7",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${anton.variable} ${instrument.variable} ${manrope.variable} ${jakarta.variable} ${jetbrains.variable} ${arabicBody.variable} ${arabicDisplay.variable} ${arabicSerif.variable}`}
    >
      <body id="top">
        <LocaleProvider locale={locale}>
          <AuthProvider>
            <FavoritesProvider>
              <StudioIntro />
              <DemoHide>
                <a className="mh-skip-link" href="#main-content">
                  {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
                </a>
              </DemoHide>
              <SiteHeader />
              <main id="main-content">{children}</main>
              <DemoHide>
                <SiteFooter locale={locale} />
              </DemoHide>
              <ScrollReveal />
            </FavoritesProvider>
          </AuthProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
