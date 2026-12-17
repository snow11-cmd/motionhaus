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
        ? "ستة نماذج أعمال من تصميم وتطوير عبدو عثماني: مقهى ومطعم في دبي، علامتا أزياء إحداهما ثلاثية الأبعاد، استوديو تصميم داخلي، وعيادة — معاينات حية داخل المتصفح."
        : "Six concept builds by Abdo Osmani: a Dubai café and restaurant, two fashion labels including a 3D cloth study, an interiors studio and a clinic — each previewable live in the browser.",
  };
}

const copy = {
  en: {
    kicker: "Selected work / 2026",
    title1: "Work made to be",
    titleEm: "looked at closely.",
    sub: "Six self-initiated concept builds across hospitality, fashion, 3D, interiors and healthcare. Each one runs live inside its own case page — open a project, scroll the real demo in the browser and judge the details.",
    noteLabel: "A note on these projects",
    note: "These are concept builds I made to show how I think in different industries, not paid client work. Every business, menu, price and person shown is fictional and labelled inside the demo. Client projects will be added here as they launch.",
    open: "Open case & live preview",
    live: "Live preview",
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
    sub: "ستة نماذج طوّرتها بنفسي في الضيافة والأزياء والتقنية ثلاثية الأبعاد والتصميم الداخلي والرعاية الصحية. كل نموذج يعمل حيًّا داخل صفحته — افتح المشروع، وتصفّح الموقع الحقيقي مباشرة في المتصفح، واحكم على التفاصيل.",
    noteLabel: "ملاحظة عن هذه المشاريع",
    note: "هذه نماذج طوّرتها لأريك كيف أفكّر في مجالات مختلفة، وليست مشاريع عملاء مدفوعة. كل نشاط ومنيو وسعر وشخص معروض هنا افتراضي وموسوم داخل النموذج. ستُضاف مشاريع العملاء هنا فور إطلاقها.",
    open: "افتح التفاصيل والمعاينة الحية",
    live: "معاينة حيّة",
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
                  style={
                    project.imagePosition
                      ? { objectPosition: project.imagePosition }
                      : undefined
                  }
                />
                <span className="al-case-live">
                  <i aria-hidden="true" />
                  {t.live}
                </span>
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
