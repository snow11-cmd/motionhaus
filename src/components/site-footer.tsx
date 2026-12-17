/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { workProjects } from "@/data/work";
import { CONTACT } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight } from "./icons";

const copy: Record<
  Locale,
  {
    intro: string;
    workTitle: string;
    allWork: string;
    studioTitle: string;
    about: string;
    pricing: string;
    cafes: string;
    contactTitle: string;
    email: string;
    instagram: string;
    rights: string;
    credits: string;
    top: string;
  }
> = {
  en: {
    intro:
      "Independent web design and development by Abdo Osmani. Fast, clear, bilingual websites for small businesses — designed and coded from scratch.",
    workTitle: "Work",
    allWork: "All selected work",
    studioTitle: "Studio",
    about: "About Abdo",
    pricing: "Pricing",
    cafes: "For cafés & restaurants",
    contactTitle: "Contact",
    email: "Email",
    instagram: "Instagram",
    rights: "All rights reserved.",
    credits: "Credits",
    top: "Back to top",
  },
  ar: {
    intro:
      "تصميم وتطوير مواقع بشكل مستقل — عبدو عثماني. مواقع سريعة وواضحة وثنائية اللغة للأعمال الصغيرة، مصممة ومكتوبة بالكود من الصفر.",
    workTitle: "الأعمال",
    allWork: "كل الأعمال المختارة",
    studioTitle: "الاستوديو",
    about: "عني",
    pricing: "الأسعار",
    cafes: "للمقاهي والمطاعم",
    contactTitle: "التواصل",
    email: "البريد الإلكتروني",
    instagram: "إنستغرام",
    rights: "جميع الحقوق محفوظة.",
    credits: "الإسناد",
    top: "إلى الأعلى",
  },
};

export function SiteFooter({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <footer className="al-footer">
      <div className="al-wrap">
        <div className="al-footer-top">
          <div className="al-footer-brand">
            <Link className="al-footer-logo" href="/">
              Abdo Osmani
              <span>AbdoLabs</span>
            </Link>
            <p>{text.intro}</p>
            <a className="al-footer-mail" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </div>

          <div className="al-footer-cols">
            <div>
              <h3>{text.workTitle}</h3>
              <Link href="/work">{text.allWork}</Link>
              {workProjects.map((project) => (
                <Link key={project.slug} href={project.href}>
                  {project.name[locale]}
                </Link>
              ))}
            </div>
            <div>
              <h3>{text.studioTitle}</h3>
              <Link href="/about">{text.about}</Link>
              <Link href="/pricing">{text.pricing}</Link>
              <Link href="/cafes">{text.cafes}</Link>
            </div>
            <div>
              <h3>{text.contactTitle}</h3>
              <a href={`mailto:${CONTACT.email}`}>
                <ArrowUpRight />
                {text.email}
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
                <ArrowUpRight />
                {text.instagram}
              </a>
            </div>
          </div>
        </div>

        <div className="al-footer-bottom">
          <p>
            © 2026 Abdo Osmani / AbdoLabs. {text.rights}
          </p>
          <div className="al-footer-meta">
            <Link href="/licenses">{text.credits}</Link>
            <a href="#top">
              {text.top} ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
