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
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
} from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "نور كلينك — نموذج موقع عيادة"
        : "Nour Clinic — clinic website concept",
    description:
      locale === "ar"
        ? "نموذج موقع عيادة من تصميم وتطوير عبدو عثماني: خدمات، أطباء، ساعات زيارة ومسار موعد واضح — بالعربية والإنجليزية."
        : "A healthcare website concept by Abdo Osmani: services, doctors, visiting hours and a calm appointment journey — designed and coded from scratch.",
  };
}

const copy = {
  en: {
    barLabel: "Concept demo",
    barText:
      "Nour Clinic is a fictional practice. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["Services", "Doctors", "Visit"],
    navCta: "Book a visit",
    hero: {
      kicker: "Family medicine & dental · Jumeirah, Dubai",
      title1: "Care that takes",
      titleEm: "its time.",
      sub: "A neighbourhood clinic for families — general medicine, dental care and pediatrics under one calm roof, in Arabic and English.",
      primary: "Book a visit",
      secondary: "Our services",
      badges: ["Family-friendly", "Arabic & English", "Evening hours"],
      floatTitle: "Walk-ins welcome",
      floatText: "Sat–Thu · until 8:00 pm",
      alt: "Doctor speaking with a patient during a consultation",
    },
    strip: [
      "Same-day appointments",
      "Family medicine",
      "Dental care",
      "Pediatrics",
    ],
    services: {
      kicker: "Services",
      title1: "One clinic",
      titleEm: "for the whole family.",
      note: "A concept list created for this demo. Services and details are illustrative.",
      items: [
        {
          name: "Family medicine",
          body: "Everyday care for adults and children: check-ups, fevers, chronic conditions and follow-ups.",
        },
        {
          name: "Dental care",
          body: "Cleanings, fillings, whitening and gentle preventive care for nervous patients.",
        },
        {
          name: "Pediatrics",
          body: "Growth checks, vaccinations and calm visits for children from newborn to teenage years.",
        },
        {
          name: "Women's health",
          body: "Routine screenings, prenatal advice and confidential consultations in a private setting.",
        },
        {
          name: "Preventive screening",
          body: "Structured health checks with a clear conversation about the results, not just a report.",
        },
        {
          name: "Lab tests",
          body: "Blood work and basic diagnostics with same-day results for most routine panels.",
        },
      ],
    },
    doctors: {
      kicker: "Doctors",
      title1: "People who",
      titleEm: "listen first.",
      note: "Concept profiles for this demo — these are not real practitioners.",
      items: [
        {
          name: "Dr. Layla Haddad",
          role: "Family medicine",
          body: "Twelve years of family practice with a special interest in preventive care for busy families.",
          image: "/work/nour/doctor-1.jpg",
          alt: "Doctor in a cream suit smiling in a bright clinic",
        },
        {
          name: "Dr. Omar Nassar",
          role: "Dental care",
          body: "Focuses on unhurried treatment and clear explanations, from first check-up to finished crown.",
          image: "/work/nour/doctor-2.jpg",
          alt: "Dentist in scrubs in a modern treatment room",
        },
        {
          name: "Dr. Sara Mahmoud",
          role: "Pediatrics",
          body: "Known for making children feel at ease — and for answering every parent's question properly.",
          image: "/work/nour/doctor-3.jpg",
          alt: "Pediatrician speaking with a child and parent",
        },
      ],
    },
    visit: {
      kicker: "Visit",
      title1: "Plan your visit.",
      titleEm: "We keep it simple.",
      p1: "Call or message us with what you need and we will find the next suitable slot. Most visits are confirmed the same day.",
      addressLabel: "Address",
      address: "Jumeirah Beach Road, Jumeirah 2, Dubai — illustrative",
      hoursLabel: "Opening hours",
      hours: [
        { day: "Saturday – Thursday", time: "8:00 – 20:00" },
        { day: "Friday", time: "10:00 – 18:00" },
      ],
      noteLabel: "Good to know",
      note: "Concept demo — no real appointments, medical services or contact details are offered on this page.",
      alts: [
        "Modern dental treatment suite in a calm clinic",
        "Close-up of a doctor holding a patient's hand",
      ],
    },
    contact: {
      kicker: "Concept demo — Nour Clinic",
      title1: "Clinics deserve",
      titleEm: "calm, credible websites.",
      body: "I design and build websites for clinics, dentists and private practices — clear services, doctor profiles, hours and a booking journey that reassures patients. Tell me about your practice and I'll reply with a clear plan.",
      subject: "Clinic website — I liked the Nour Clinic demo",
      note: "Concept demo by AbdoLabs — Nour Clinic is not a real practice.",
      back: "See all work",
    },
  },
  ar: {
    barLabel: "نموذج تصميم",
    barText:
      "نور كلينك عيادة افتراضية. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["الخدمات", "الأطباء", "الزيارة"],
    navCta: "احجز زيارة",
    hero: {
      kicker: "طب العائلة والأسنان · جميرا، دبي",
      title1: "رعاية تمنحك",
      titleEm: "وقتها.",
      sub: "عيادة حيّ للعائلات — طب عام، عناية بالأسنان وطب أطفال تحت سقف هادئ واحد، بالعربية والإنجليزية.",
      primary: "احجز زيارة",
      secondary: "خدماتنا",
      badges: ["مناسبة للعائلات", "عربي وإنجليزي", "مواعيد مسائية"],
      floatTitle: "نرحّب بالزيارات المباشرة",
      floatText: "السبت – الخميس · حتى ٨ مساءً",
      alt: "طبيب يتحدث مع مريض أثناء استشارة",
    },
    strip: [
      "مواعيد في نفس اليوم",
      "طب العائلة",
      "عناية بالأسنان",
      "طب الأطفال",
    ],
    services: {
      kicker: "الخدمات",
      title1: "عيادة واحدة",
      titleEm: "لكل العائلة.",
      note: "قائمة افتراضية أُنشئت لهذا النموذج. الخدمات والتفاصيل للتوضيح فقط.",
      items: [
        {
          name: "طب العائلة",
          body: "رعاية يومية للكبار والأطفال: فحوصات، حمّى، حالات مزمنة ومتابعة دورية.",
        },
        {
          name: "العناية بالأسنان",
          body: "تنظيف، حشوات، تبييض ورعاية وقائية لطيفة للمرضى القلقين.",
        },
        {
          name: "طب الأطفال",
          body: "متابعة النمو، تطعيمات وزيارات هادئة للأطفال من الولادة حتى المراهقة.",
        },
        {
          name: "صحة المرأة",
          body: "فحوصات روتينية، نصائح ما قبل الولادة واستشارات خاصة بسرية تامة.",
        },
        {
          name: "الفحص الوقائي",
          body: "فحوصات صحية منظّمة مع محادثة واضحة حول النتائج، لا مجرد تقرير.",
        },
        {
          name: "التحاليل المخبرية",
          body: "تحاليل دم وتشخيصات أساسية مع نتائج في نفس اليوم لمعظم الفحوصات الروتينية.",
        },
      ],
    },
    doctors: {
      kicker: "الأطباء",
      title1: "أشخاص",
      titleEm: "يستمعون أولًا.",
      note: "ملفات افتراضية لهذا النموذج — هؤلاء ليسوا أطباء حقيقيين.",
      items: [
        {
          name: "د. ليلى حداد",
          role: "طب العائلة",
          body: "اثنتا عشرة سنة في طب العائلة مع اهتمام خاص بالرعاية الوقائية للعائلات المشغولة.",
          image: "/work/nour/doctor-1.jpg",
          alt: "طبيبة ببدلة كريمية تبتسم في عيادة مشرقة",
        },
        {
          name: "د. عمر نصار",
          role: "العناية بالأسنان",
          body: "يركّز على العلاج دون استعجال وشرح واضح، من أول فحص حتى تركيب التاج.",
          image: "/work/nour/doctor-2.jpg",
          alt: "طبيب أسنان بملابس طبية في غرفة علاج حديثة",
        },
        {
          name: "د. سارة محمود",
          role: "طب الأطفال",
          body: "معروفة بجعل الأطفال مرتاحين — وبالإجابة على كل سؤال لوالديهم كما ينبغي.",
          image: "/work/nour/doctor-3.jpg",
          alt: "طبيبة أطفال تتحدث مع طفل وأحد والديه",
        },
      ],
    },
    visit: {
      kicker: "الزيارة",
      title1: "خطّط لزيارتك.",
      titleEm: "نجعلها بسيطة.",
      p1: "اتصل أو راسلنا بما تحتاجه وسنجد أقرب موعد مناسب. معظم الزيارات تُؤكَّد في اليوم نفسه.",
      addressLabel: "العنوان",
      address: "شارع كورنيش جميرا، جميرا ٢، دبي — للتوضيح",
      hoursLabel: "ساعات العمل",
      hours: [
        { day: "السبت – الخميس", time: "٨:٠٠ – ٢٠:٠٠" },
        { day: "الجمعة", time: "١٠:٠٠ – ١٨:٠٠" },
      ],
      noteLabel: "معلومات مفيدة",
      note: "نموذج تصميم — لا توجد مواعيد أو خدمات طبية أو بيانات تواصل حقيقية في هذه الصفحة.",
      alts: [
        "غرفة علاج أسنان حديثة في عيادة هادئة",
        "لقطة قريبة لطبيب يمسك يد مريض",
      ],
    },
    contact: {
      kicker: "نموذج تصميم — نور كلينك",
      title1: "العيادات تستحق",
      titleEm: "مواقع هادئة وموثوقة.",
      body: "أصمّم وأبني مواقع للعيادات وأطباء الأسنان والعيادات الخاصة — خدمات واضحة، ملفات أطباء، مواعيد ومسار حجز يطمئن المرضى. أخبرني عن عيادتك وأرد بخطة واضحة.",
      subject: "موقع عيادة — أعجبني نموذج نور كلينك",
      note: "نموذج من AbdoLabs — نور كلينك ليست عيادة حقيقية.",
      back: "شاهد كل الأعمال",
    },
  },
} as const;

export default async function NourClinicDemo() {
  const locale = await getLocale();
  const t = copy[locale];
  const navHrefs = ["#services", "#doctors", "#visit"];

  return (
    <div className="al-page">
      <div className="dm-bar">
        <span className="dm-bar-label">
          <strong>{t.barLabel}</strong>
          <span>{t.barText}</span>
        </span>
        <span className="dm-bar-links">
          <Link href="/work">{t.barWork}</Link>
          <Link href="/#contact">{t.barCta} ↗</Link>
        </span>
      </div>

      <div className="dm dm-nour">
        <div className="dm-wrap">
          <nav className="dm-nav" aria-label="Nour Clinic concept">
            <Link href="/work/nour-clinic" className="dm-logo">
              Nour Clinic
            </Link>
            <div className="dm-nav-links">
              {t.nav.map((label, index) => (
                <a key={label} href={navHrefs[index]}>
                  {label}
                </a>
              ))}
            </div>
            <a className="dm-nav-cta" href="#visit">
              {t.navCta}
            </a>
          </nav>
        </div>

        <header className="dm-hero">
          <div className="dm-wrap dm-hero-grid">
            <div>
              <span className="dm-kicker">{t.hero.kicker}</span>
              <h1 className="dm-hero-title">
                {t.hero.title1}
                <br />
                <em>{t.hero.titleEm}</em>
              </h1>
              <p className="dm-hero-sub">{t.hero.sub}</p>
              <div className="dm-actions">
                <a className="dm-btn" href="#visit">
                  {t.hero.primary}
                  <ArrowRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="#services">
                  {t.hero.secondary}
                  <ArrowUpRight />
                </a>
              </div>
              <div className="dm-badges">
                {t.hero.badges.map((badge) => (
                  <span className="dm-badge-item" key={badge}>
                    <CheckIcon />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="dm-media dm-media--portrait dm-hero-visual">
              <Image
                src="/work/nour/hero.jpg"
                alt={t.hero.alt}
                fill
                priority
                sizes="(max-width: 900px) 92vw, 44vw"
              />
              <div className="dm-float-card">
                <strong>{t.hero.floatTitle}</strong>
                <span>{t.hero.floatText}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dm-strip">
          <div className="dm-strip-inner">
            {t.strip.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <section className="dm-section" id="services">
          <div className="dm-wrap">
            <div className="dm-sec-head">
              <div>
                <span className="dm-kicker">{t.services.kicker}</span>
                <h2 className="dm-sec-title">
                  {t.services.title1} <em>{t.services.titleEm}</em>
                </h2>
              </div>
              <p className="dm-sec-note">{t.services.note}</p>
            </div>
            <div className="dm-service-grid">
              {t.services.items.map((item, index) => (
                <article className="dm-service-card" key={item.name}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.name}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dm-section dm-section--line" id="doctors">
          <div className="dm-wrap">
            <div className="dm-sec-head">
              <div>
                <span className="dm-kicker">{t.doctors.kicker}</span>
                <h2 className="dm-sec-title">
                  {t.doctors.title1} <em>{t.doctors.titleEm}</em>
                </h2>
              </div>
              <p className="dm-sec-note">{t.doctors.note}</p>
            </div>
            <div className="dm-doctors">
              {t.doctors.items.map((doctor) => (
                <article className="dm-doctor" key={doctor.name}>
                  <div className="dm-media">
                    <Image
                      src={doctor.image}
                      alt={doctor.alt}
                      fill
                      sizes="(max-width: 700px) 90vw, 32vw"
                    />
                  </div>
                  <div className="dm-doctor-info">
                    <strong>{doctor.name}</strong>
                    <span>{doctor.role}</span>
                    <p>{doctor.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dm-section dm-section--line" id="visit">
          <div className="dm-wrap dm-visit">
            <div className="dm-copy">
              <span className="dm-kicker">{t.visit.kicker}</span>
              <h2 className="dm-sec-title">
                {t.visit.title1} <em>{t.visit.titleEm}</em>
              </h2>
              <p>{t.visit.p1}</p>
              <div className="dm-visit-card">
                <div className="dm-visit-block">
                  <h4>{t.visit.addressLabel}</h4>
                  <p>{t.visit.address}</p>
                </div>
                <div className="dm-visit-block">
                  <h4>{t.visit.hoursLabel}</h4>
                  <table className="dm-hours">
                    <tbody>
                      {t.visit.hours.map((row) => (
                        <tr key={row.day}>
                          <td>{row.day}</td>
                          <td>{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="dm-visit-block">
                  <h4>{t.visit.noteLabel}</h4>
                  <p>{t.visit.note}</p>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <div className="dm-media dm-media--wide">
                <Image
                  src="/work/nour/suite.jpg"
                  alt={t.visit.alts[0]}
                  fill
                  sizes="(max-width: 900px) 92vw, 46vw"
                />
              </div>
              <div className="dm-media dm-media--wide">
                <Image
                  src="/work/nour/care.jpg"
                  alt={t.visit.alts[1]}
                  fill
                  sizes="(max-width: 900px) 92vw, 46vw"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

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
