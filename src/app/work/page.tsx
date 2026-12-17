/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { workProjects } from "@/data/work";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الأعمال المختارة" : "Selected work",
    description:
      locale === "ar"
        ? "نماذج أعمال حقيقية من تصميم وتطوير عبدو عثماني: مقهى في دبي، علامة أزياء، وعيادة طبية — عربية وإنجليزية ومصممة من الصفر."
        : "Selected concept builds by Abdo Osmani: a Dubai café, a fashion label and a family clinic — designed and coded from scratch in English and Arabic.",
  };
}

const copy = {
  en: {
    kicker: "Selected work / 2026",
    title1: "Work made to be",
    titleEm: "looked at closely.",
    sub: "Three self-initiated concept builds across hospitality, fashion and healthcare. Each one is a real, working page — designed, written and coded from scratch. Open them and judge the details.",
    noteLabel: "A note on these projects",
    note: "These are concept builds I made to show how I think in different industries, not paid client work. Client projects will be added here as they launch.",
    open: "Open the full demo",
    year: "Year",
    scope: "What I did",
    contact: {
      kicker: "Your project next",
      title1: "Have something",
      titleEm: "in mind?",
      body: "Tell me what your business does and what you need from a website. I reply within one working day with honest next steps and a clear price.",
      subject: "Project enquiry — selected work page",
    },
  },
  ar: {
    kicker: "أعمال مختارة / 2026",
    title1: "أعمال تستحق",
    titleEm: "نظرة متأنية.",
    sub: "ثلاثة نماذج طوّرتها بنفسي في الضيافة والأزياء والرعاية الصحية. كل واحد منها صفحة حقيقية تعمل — صمّمتها وكتبت محتواها وبرمجتها من الصفر. افتحها واحكم على التفاصيل.",
    noteLabel: "ملاحظة عن هذه المشاريع",
    note: "هذه نماذج طوّرتها لأريك كيف أفكّر في مجالات مختلفة، وليست مشاريع عملاء مدفوعة. ستُضاف مشاريع العملاء هنا فور إطلاقها.",
    open: "افتح النموذج كاملًا",
    year: "السنة",
    scope: "ما قمت به",
    contact: {
      kicker: "مشروعك هو التالي",
      title1: "لديك فكرة",
      titleEm: "في بالك؟",
      body: "أخبرني عن نشاطك وما تحتاجه من الموقع. أرد خلال يوم عمل واحد بخطوات واضحة وسعر محدد.",
      subject: "استفسار عن مشروع — صفحة الأعمال",
    },
  },
} as const;

export default async function WorkPage() {
  const locale = await getLocale();
  const t = copy[locale];

  return (
    <div className="al-page al-work-page">
      <section className="al-page-head">
        <div className="al-wrap">
          <span className="al-kicker">{t.kicker}</span>
          <h1 className="al-page-title">
            {t.title1} <em>{t.titleEm}</em>
          </h1>
          <p className="al-page-sub">{t.sub}</p>
        </div>
      </section>

      <section className="al-section al-work-index">
        <div className="al-wrap">
          {workProjects.map((project, index) => (
            <article className="al-case" key={project.slug} data-reveal>
              <Link href={project.href} className="al-case-media">
                <Image
                  src={project.image}
                  alt={project.name[locale]}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 900px) 92vw, 56vw"
                />
              </Link>
              <div className="al-case-body">
                <div className="al-case-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.year}</span>
                </div>
                <span className="al-case-meta">{project.meta[locale]}</span>
                <h2>{project.name[locale]}</h2>
                <p>{project.summary[locale]}</p>
                <dl className="al-case-facts">
                  <div>
                    <dt>{t.scope}</dt>
                    <dd>{project.services[locale]}</dd>
                  </div>
                </dl>
                <ul className="al-tags">
                  {project.tags[locale].map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link href={project.href} className="al-btn al-btn--ink">
                  {t.open}
                  <ArrowUpRight />
                </Link>
              </div>
            </article>
          ))}

          <div className="al-work-note">
            <span>{t.noteLabel}</span>
            <p>{t.note}</p>
          </div>
        </div>
      </section>

      <section className="al-contact">
        <div className="al-wrap">
          <div className="al-contact-inner">
            <div className="al-contact-main">
              <span className="al-kicker al-kicker--light">
                {t.contact.kicker}
              </span>
              <h2 className="al-contact-title">
                {t.contact.title1} <em>{t.contact.titleEm}</em>
              </h2>
            </div>
            <div className="al-contact-side">
              <p>{t.contact.body}</p>
              <ContactButtons subject={t.contact.subject} />
              <Link href="/pricing" className="al-contact-link">
                {locale === "ar" ? "شاهد الأسعار" : "See pricing"}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
