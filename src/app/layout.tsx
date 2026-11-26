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
import { LocaleProvider } from "@/components/locale-provider";
import { MotionEnhancer } from "@/components/motion-enhancer";
import { ScrollProgress } from "@/components/scroll-progress";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StudioIntro } from "@/components/studio-intro";
import { getLocale } from "@/lib/locale-server";
import "./globals.css";
import "./redesign.css";
import "./scrollhaus.css";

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
      metadataBase: new URL("https://abdolabs.studio"),
      title: {
        default: "AbdoLabs — تصميم مواقع وتطوير واجهات",
        template: "%s — AbdoLabs",
      },
      description:
        "AbdoLabs هو استوديو عبدو المستقل لتصميم المواقع وتطوير الواجهات الأمامية: مواقع تحريرية قائمة على الحركة، مصممة ومبنية بـ React وNext.js وTypeScript.",
      keywords: [
        "تصميم مواقع",
        "تطوير واجهات",
        "مطور إبداعي",
        "React",
        "Next.js",
        "TypeScript",
        "Three.js",
        "حركة تمرير",
        "تصميم معرض أعمال",
        "موقع مخصص",
      ],
      openGraph: {
        title: "AbdoLabs — تصميم مواقع وتطوير واجهات",
        description:
          "مواقع تحريرية قائمة على الحركة، مصممة ومكتوبة بالكود. أعمال مختارة ومعاينات حية وتصميم مواقع مخصص من AbdoLabs.",
        type: "website",
        locale: "ar_AR",
        images: [
          {
            url: "/covers/solace.jpg",
            width: 1440,
            height: 900,
            alt: "Solace — اتجاه لمجلة سفر ساحلية",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "AbdoLabs — تصميم مواقع وتطوير واجهات",
        description:
          "مواقع تحريرية قائمة على الحركة، مصممة ومكتوبة بالكود. أعمال مختارة ومعاينات حية وتصميم مواقع مخصص من AbdoLabs.",
        images: ["/covers/solace.jpg"],
      },
      alternates: {
        canonical: "/",
        languages: { en: "/", ar: "/" },
      },
    };
  }

  return {
    metadataBase: new URL("https://abdolabs.studio"),
    title: {
      default: "AbdoLabs — Web design & front-end development",
      template: "%s — AbdoLabs",
    },
    description:
      "AbdoLabs is the independent web design and front-end development practice of Abdo — editorial, motion-led websites designed and built with React, Next.js and TypeScript.",
    keywords: [
      "web design",
      "front-end development",
      "creative developer",
      "React developer",
      "Next.js developer",
      "TypeScript",
      "Three.js",
      "scroll animation",
      "portfolio design",
      "commission website",
    ],
    openGraph: {
      title: "AbdoLabs — Web design & front-end development",
      description:
        "Editorial, motion-led websites designed and built in code. Selected work, live previews and custom web design by AbdoLabs.",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "/covers/solace.jpg",
          width: 1440,
          height: 900,
          alt: "Solace — a coastal travel journal direction",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "AbdoLabs — Web design & front-end development",
      description:
        "Editorial, motion-led websites designed and built in code. Selected work, live previews and custom web design by AbdoLabs.",
      images: ["/covers/solace.jpg"],
    },
    alternates: {
      canonical: "/",
      languages: { en: "/", ar: "/" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0F1C",
  colorScheme: "dark",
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
              <a className="mh-skip-link" href="#main-content">
                {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
              </a>
              <ScrollProgress />
              <SiteHeader />
              <main id="main-content">{children}</main>
              <SiteFooter locale={locale} />
              <ScrollReveal />
              <MotionEnhancer />
            </FavoritesProvider>
          </AuthProvider>
          <StudioIntro />
        </LocaleProvider>
      </body>
    </html>
  );
}
