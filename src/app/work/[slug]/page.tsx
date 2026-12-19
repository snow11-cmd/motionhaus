/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactButtons } from "@/components/contact-buttons";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
} from "@/components/icons";
import { WorkPreview } from "@/components/work-preview";
import { getWorkCase } from "@/data/work-cases";
import { getWorkProject, workProjects } from "@/data/work";
import { getLocale } from "@/lib/locale-server";

interface WorkCasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: WorkCasePageProps): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const project = getWorkProject(slug);
  if (!project) return { title: "Work" };

  return {
    title:
      locale === "ar"
        ? `${project.name.ar} — نموذج موقع`
        : `${project.name.en} — website concept`,
    description: project.summary[locale],
    openGraph: {
      title: `${project.name[locale]} — AbdoLabs concept`,
      description: project.summary[locale],
      images: [{ url: project.image }],
    },
  };
}

const copy = {
  en: {
    workCrumb: "Work",
    year: "Year",
    sector: "Sector",
    scope: "What I did",
    stack: "Built with",
    previewCta: "View live preview",
    projectCta: "Start a similar project",
    liveKicker: "Live preview",
    liveTitle1: "Try it inside",
    liveTitleEm: "the browser.",
    liveNote:
      "This is the real concept build running in a live frame. Scroll through every section, switch to the mobile view, or open it full screen in its own tab.",
    conceptNoteLabel: "A note on this project",
    conceptNote:
      "This is a self-initiated concept build, not paid client work. The business, services, prices, people and location are fictional and labelled as a concept inside the demo.",
    factsKicker: "Project notes",
    factsTitle: "What this concept shows.",
    deliverable: "Deliverable",
    languages: "Languages",
    languagesValue: "English and Arabic, with full right-to-left layout",
    design: "Design & build",
    designValue: "Built by hand — no page builder, no recycled theme",
    seeAlso: "The live demo",
    openDemo: "Open standalone demo",
    next: "Next project",
    nextCta: "View case & preview",
    contact: {
      kicker: "Your project next",
      title1: "Want a site",
      titleEm: "with this level of care?",
      body: "Tell me what your business does and what you need from a website. I reply within one working day with honest next steps and a clear price.",
      subject: (name: string) => `Project enquiry — I liked the ${name} concept`,
      note: "Concept builds by AbdoLabs — every business shown here is fictional.",
      back: "See all work",
    },
  },
  ar: {
    workCrumb: "الأعمال",
    year: "السنة",
    sector: "المجال",
    scope: "ما قمت به",
    stack: "بُني باستخدام",
    previewCta: "شاهد المعاينة الحية",
    projectCta: "ابدأ مشروعًا مشابهًا",
    liveKicker: "معاينة حيّة",
    liveTitle1: "جرّبه داخل",
    liveTitleEm: "المتصفح.",
    liveNote:
      "هذا هو النموذج الحقيقي يعمل داخل إطار حي. مرّر في كل الأقسام، بدّل إلى عرض الجوال، أو افتحه بملء الشاشة في تبويب مستقل.",
    conceptNoteLabel: "ملاحظة عن هذا المشروع",
    conceptNote:
      "هذا نموذج طوّرته بنفسي وليس مشروع عميل مدفوع. النشاط والخدمات والأسعار والأشخاص والموقع افتراضية وموسومة بوضوح داخل النموذج.",
    factsKicker: "ملاحظات المشروع",
    factsTitle: "ماذا يُظهر هذا النموذج؟",
    deliverable: "المُخرَج",
    languages: "اللغات",
    languagesValue: "الإنجليزية والعربية، مع تخطيط كامل من اليمين إلى اليسار",
    design: "التصميم والتطوير",
    designValue: "مبني يدويًا — بلا أدوات صفحات ولا قوالب جاهزة",
    seeAlso: "النموذج الحي",
    openDemo: "افتح النموذج المستقل",
    next: "المشروع التالي",
    nextCta: "شاهد التفاصيل والمعاينة",
    contact: {
      kicker: "مشروعك هو التالي",
      title1: "تريد موقعًا",
      titleEm: "بهذا المستوى من العناية؟",
      body: "أخبرني عن نشاطك وما تحتاجه من الموقع. أرد خلال يوم عمل واحد بخطوات واضحة وسعر محدد.",
      subject: (name: string) => `استفسار عن مشروع — أعجبني نموذج ${name}`,
      note: "نماذج من AbdoLabs — جميع الأنشطة المعروضة هنا افتراضية.",
      back: "شاهد كل الأعمال",
    },
  },
} as const;

export default async function WorkCasePage({ params }: WorkCasePageProps) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const project = getWorkProject(slug);
  const caseCopy = getWorkCase(slug)?.[locale];

  if (!project || !caseCopy) notFound();

  const t = copy[locale];
  const index = workProjects.findIndex((item) => item.slug === slug);
  const nextProject = workProjects[(index + 1) % workProjects.length];
  const nextName = nextProject.name[locale];

  return (
    <div
      className="al-page al-casepage"
      style={
        {
          "--wc-accent": project.accent,
          "--wc-stage": project.stage,
        } as CSSProperties
      }
    >
      <section className="wc-head">
        <div className="al-wrap">
          <nav className="wc-crumbs" aria-label={t.workCrumb}>
            <Link href="/work">{t.workCrumb}</Link>
            <span aria-hidden="true">/</span>
            <span>{project.name[locale]}</span>
          </nav>

          <div className="wc-head-grid">
            <div>
              <span className="al-kicker">
                {locale === "ar" ? "نموذج تصميم" : "Concept build"}{" "}
                {String(index + 1).padStart(2, "0")} — {project.meta[locale]}
              </span>
              <h1 className="wc-title">{project.name[locale]}</h1>
              <p className="wc-headline">{caseCopy.headline}</p>
            </div>
            <div className="wc-head-side">
              <p className="wc-intro">{caseCopy.intro}</p>
              <div className="wc-head-actions">
                <a className="al-btn al-btn--ink" href="#live-preview">
                  {t.previewCta}
                  <ArrowDown />
                </a>
                <Link className="al-btn al-btn--ghost" href="/#contact">
                  {t.projectCta}
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>

          <dl className="wc-meta">
            <div>
              <dt>{t.year}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>{t.sector}</dt>
              <dd>{project.sector[locale]}</dd>
            </div>
            <div>
              <dt>{t.scope}</dt>
              <dd>{project.services[locale]}</dd>
            </div>
            <div>
              <dt>{t.stack}</dt>
              <dd>{project.stack[locale]}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wc-preview" id="live-preview">
        <div className="al-wrap">
          <div className="wc-preview-head">
            <div>
              <span className="al-kicker al-kicker--light">{t.liveKicker}</span>
              <h2 className="wc-preview-title">
                {t.liveTitle1} <em>{t.liveTitleEm}</em>
              </h2>
            </div>
            <p>{t.liveNote}</p>
          </div>

          <WorkPreview
            slug={project.slug}
            title={project.name[locale]}
            previewUrl={project.previewUrl}
            demoHref={project.demoHref}
            locale={locale}
            stage={project.stage}
          />

          <div className="wc-disclaimer">
            <span>{t.conceptNoteLabel}</span>
            <p>{t.conceptNote}</p>
          </div>
        </div>
      </section>

      <section className="al-section wc-story">
        <div className="al-wrap wc-story-grid">
          <div className="wc-brief">
            <span className="al-kicker">01 / {caseCopy.brief.title}</span>
            <div className="wc-brief-body">
              {caseCopy.brief.body.map((paragraph, i) => (
                <p key={paragraph} className={i === 0 ? "wc-lead" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="wc-approach">
            <span className="al-kicker">02 / {caseCopy.approach.title}</span>
            <ol className="wc-points">
              {caseCopy.approach.points.map((point, i) => (
                <li key={point.title}>
                  <span className="wc-point-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="wc-inside">
        <div className="al-wrap">
          <div className="wc-inside-head">
            <span className="al-kicker">03 / {caseCopy.inside.kicker}</span>
            <h2 className="wc-inside-title">{caseCopy.inside.title}</h2>
          </div>
          <div className="wc-inside-grid">
            {caseCopy.inside.items.map((item, i) => (
              <article key={item.title} data-reveal>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="al-section wc-facts">
        <div className="al-wrap wc-facts-grid">
          <div>
            <span className="al-kicker">04 / {t.factsKicker}</span>
            <h2 className="wc-story-title">{t.factsTitle}</h2>
            <ul className="al-tags">
              {project.tags[locale].map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <dl className="wc-details">
            <div>
              <dt>{t.deliverable}</dt>
              <dd>{project.deliverable[locale]}</dd>
            </div>
            <div>
              <dt>{t.languages}</dt>
              <dd>{t.languagesValue}</dd>
            </div>
            <div>
              <dt>{t.design}</dt>
              <dd>{t.designValue}</dd>
            </div>
            <div>
              <dt>{t.seeAlso}</dt>
              <dd>
                <a
                  className="wc-detail-link"
                  href={project.demoHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.openDemo}
                  <ArrowUpRight />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Link href={nextProject.href} className="wc-next">
        <Image
          src={nextProject.image}
          alt=""
          fill
          sizes="100vw"
          style={
            nextProject.imagePosition
              ? { objectPosition: nextProject.imagePosition }
              : undefined
          }
        />
        <span className="wc-next-shade" aria-hidden="true" />
        <span className="al-wrap wc-next-inner">
          <span className="wc-next-kicker">{t.next}</span>
          <span className="wc-next-name">{nextName}</span>
          <span className="wc-next-cta">
            {t.nextCta}
            <ArrowRight />
          </span>
        </span>
      </Link>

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
              <ContactButtons subject={t.contact.subject(project.name[locale])} />
              <span className="al-contact-note">{t.contact.note}</span>
              <Link href="/work" className="al-contact-link">
                {t.contact.back}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
