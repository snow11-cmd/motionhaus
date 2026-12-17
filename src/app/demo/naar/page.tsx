/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo-chrome";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "نار — نموذج موقع مطعم على الحطب"
        : "Naar — wood-fired restaurant website concept",
    description:
      locale === "ar"
        ? "نموذج موقع مطعم على الحطب من تصميم وتطوير عبدو عثماني: أجواء داكنة، منيو كامل، حكاية المطبخ ومعلومات الحجز — بالعربية والإنجليزية."
        : "A wood-fired restaurant website concept by Abdo Osmani: moody art direction, a full menu, kitchen story and reservation details — designed and coded in English and Arabic.",
  };
}

const copy = {
  en: {
    barLabel: "Concept demo",
    barText:
      "Naar is a fictional restaurant. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["The fire", "Menu", "Visit"],
    navCta: "Book a table",
    hero: {
      kicker: "Wood-fired grill · Al Quoz, Dubai",
      title1: "Cooked by fire.",
      titleEm: "Kept simple.",
      sub: "A wood-fired grill for long dinners, mezze to share and whole fish kissed by ember. Dark room, warm light, nothing rushed.",
      primary: "See the menu",
      secondary: "Find the table",
      meta: ["Dinner Tue – Sun · 18:00 – 00:00", "Alserkal Avenue, Al Quoz"],
      tag: "The room · 19:30",
      altRoom: "Dimly lit dining room with warm lamps and stone walls",
      altGrill: "Chef cooking over open flames on the grill",
    },
    strip: [
      "Wood-fired grill",
      "Mezze & small plates",
      "Whole fish",
      "Al Quoz, Dubai",
    ],
    fire: {
      kicker: "The fire",
      title1: "Everything starts",
      titleEm: "with wood and salt.",
      p1: "No gas, no shortcuts. The grill burns oak and citrus wood from morning prep until the last table leaves, and almost everything on the menu passes over it: whole fish, lamb kofta, hispi cabbage, even the flatbread.",
      p2: "The room is deliberately dark and unhurried. Come for a quick mezze at the counter, or settle in for three hours with friends and a table full of plates to share.",
      facts: [
        { strong: "Oak & citrus wood", span: "The only heat we cook on" },
        { strong: "Open flame", span: "Grilled to order, never held" },
        { strong: "Dinner only", span: "Tuesday to Sunday" },
      ],
      note: "Naar is a concept restaurant — the details above are illustrative.",
      alt: "Chef carefully plating a dish in a dark kitchen",
    },
    menu: {
      kicker: "The menu",
      title1: "Order for the table.",
      titleEm: "Share what you love.",
      note: "Concept menu · prices in AED · dishes and prices are fictional",
      foot: "Prices in AED · dishes change with the season",
      groups: [
        {
          name: "Mezze & cold",
          items: [
            { name: "Hummus, burnt butter", desc: "Chickpea, brown butter, pine nuts", price: "38" },
            { name: "Muhammara", desc: "Roasted red pepper, walnut, pomegranate", price: "36" },
            { name: "Charred eggplant", desc: "Smoked aubergine, tahini, herbs", price: "34" },
            { name: "Fattoush", desc: "Sumac, mint, crisp flatbread", price: "36" },
            { name: "Mezze board", desc: "Chef's choice of four, for two", price: "88" },
          ],
        },
        {
          name: "From the fire",
          items: [
            { name: "Whole sea bass", desc: "Lemon, za'atar, olive oil — for two", price: "165" },
            { name: "Lamb kofta", desc: "Onion, sumac, grilled flatbread", price: "95" },
            { name: "Harra prawns", desc: "Chilli, coriander, garlic butter", price: "110" },
            { name: "Half chicken", desc: "Garlic, toum, charred lemon", price: "92" },
            { name: "Hispi cabbage", desc: "Tahini, date syrup, dukkah", price: "48" },
          ],
        },
        {
          name: "Sides & sweets",
          items: [
            { name: "Saffron rice", desc: "Fried onion, toasted almonds", price: "32" },
            { name: "Batata harra", desc: "Crisp potato, coriander, chilli", price: "28" },
            { name: "Wood-oven flatbread", desc: "Blistered, olive oil, sea salt", price: "16" },
            { name: "Knafeh cheesecake", desc: "Orange blossom, pistachio", price: "42" },
            { name: "Muhallabia", desc: "Rose, pistachio, crisp filo", price: "32" },
          ],
        },
      ],
    },
    gallery: [
      {
        src: "/work/naar/mezze.jpg",
        alt: "Mezze platter with hummus, falafel and grilled meats",
        caption: "Mezze board for two",
      },
      {
        src: "/work/naar/fish.jpg",
        alt: "Grilled sea bass fillet with greens on a dark plate",
        caption: "Whole sea bass, za'atar",
      },
      {
        src: "/work/naar/bar.jpg",
        alt: "Warm wooden bar and dining room at Naar",
        caption: "The room before service",
      },
    ],
    visit: {
      kicker: "Visit",
      title1: "Find us in",
      titleEm: "Al Quoz.",
      p1: "Tucked behind the galleries on Alserkal Avenue, with a long counter for solo dinners and a courtyard for cooler evenings. Parking is available on the avenue after 6pm.",
      addressLabel: "Address",
      address: "Warehouse 14, Alserkal Avenue, Al Quoz 1, Dubai — illustrative",
      hoursLabel: "Dinner service",
      hours: [
        { day: "Tuesday – Thursday", time: "18:00 – 00:00" },
        { day: "Friday – Saturday", time: "18:00 – 01:00" },
        { day: "Sunday", time: "18:00 – 23:30" },
        { day: "Monday", time: "Closed" },
      ],
      bookingLabel: "Reservations",
      bookingTitle: "Tables by phone or Instagram",
      bookingBody: "Half the room is kept for walk-ins. For groups of six or more, message us the day before and we will plan the menu with you.",
      noteLabel: "Good to know",
      note: "Concept page — no real reservations, phone numbers or addresses. Naar is a fictional restaurant made to show the design.",
      cta: "Book a table",
    },
    contact: {
      kicker: "Concept demo — Naar",
      title1: "Want a restaurant site",
      titleEm: "people can almost taste?",
      body: "I design and build restaurant websites that put the menu, the mood and the booking details first — in Arabic and English. Tell me about your restaurant and I'll reply with a clear plan and price.",
      note: "Concept demo by AbdoLabs — Naar is not a real restaurant.",
      back: "See all work",
    },
  },
  ar: {
    barLabel: "نموذج تصميم",
    barText:
      "نار مطعم افتراضي. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["الحطب", "المنيو", "زيارتنا"],
    navCta: "احجز طاولة",
    hero: {
      kicker: "مشوى على الحطب · القوز، دبي",
      title1: "مطهوّ على النار.",
      titleEm: "بلا تعقيد.",
      sub: "مشوى على الحطب لعشاءات طويلة، ومقبلات للمشاركة، وسمك كامل يلامس الجمر. قاعة داكنة، ضوء دافئ، ولا شيء يستعجل.",
      primary: "شاهد المنيو",
      secondary: "اعرف مكاننا",
      meta: ["العشاء الثلاثاء – الأحد · ١٨:٠٠ – ٠٠:٠٠", "السركال أفنيو، القوز"],
      tag: "القاعة · ١٩:٣٠",
      altRoom: "قاعة طعام داكنة بمصابيح دافئة وجدران حجرية",
      altGrill: "طاهٍ يطبخ على لهب مفتوح فوق المشوى",
    },
    strip: [
      "مشوى على الحطب",
      "مقبلات وأطباق صغيرة",
      "سمك كامل",
      "القوز، دبي",
    ],
    fire: {
      kicker: "الحطب",
      title1: "كل شيء يبدأ",
      titleEm: "بالخشب والملح.",
      p1: "لا غاز ولا اختصارات. يحترق المشوى بحطب البلوط والحمضيات من تحضير الصباح حتى مغادرة آخر طاولة، وكل ما في المنيو تقريبًا يمرّ عليه: السمك الكامل، كفتة اللحم، ملفوف هيسبي، وحتى الخبز.",
      p2: "القاعة داكنة عن قصد وغير مستعجلة. تعال لمقبلات سريعة على البار، أو اجلس ثلاث ساعات مع الأصدقاء وطاولة مليئة بالأطباق للمشاركة.",
      facts: [
        { strong: "بلوط وحمضيات", span: "المصدر الوحيد للحرارة" },
        { strong: "لهب مفتوح", span: "يُشوى حسب الطلب" },
        { strong: "عشاء فقط", span: "من الثلاثاء إلى الأحد" },
      ],
      note: "نار مطعم افتراضي — التفاصيل أعلاه للتوضيح فقط.",
      alt: "طاهٍ يقدّم طبقًا بعناية في مطبخ داكن",
    },
    menu: {
      kicker: "المنيو",
      title1: "اطلب للطاولة.",
      titleEm: "وشارك ما تحب.",
      note: "منيو نموذج · الأسعار بالدرهم · الأطباق والأسعار افتراضية",
      foot: "الأسعار بالدرهم · الأطباق تتغيّر مع الموسم",
      groups: [
        {
          name: "مقبلات وبارد",
          items: [
            { name: "حمص بالزبدة المحروقة", desc: "حمص، زبدة بنية، صنوبر", price: "٣٨" },
            { name: "محمّرة", desc: "فلفل أحمر مشوي، جوز، رمان", price: "٣٦" },
            { name: "باذنجان مشوي", desc: "باذنجان مدخّن، طحينة، أعشاب", price: "٣٤" },
            { name: "فتوش", desc: "سماق، نعناع، خبز مقرمش", price: "٣٦" },
            { name: "لوحة مقبلات", desc: "اختيار الشيف من أربعة، لشخصين", price: "٨٨" },
          ],
        },
        {
          name: "من الحطب",
          items: [
            { name: "سمك قاروص كامل", desc: "ليمون، زعتر، زيت زيتون — لشخصين", price: "١٦٥" },
            { name: "كفتة لحم", desc: "بصل، سماق، خبز مشوي", price: "٩٥" },
            { name: "روبيان حار", desc: "فلفل، كزبرة، زبدة بالثوم", price: "١١٠" },
            { name: "نصف دجاجة", desc: "ثوم، طرطور، ليمون مشوي", price: "٩٢" },
            { name: "ملفوف هيسبي", desc: "طحينة، دبس تمر، دقة", price: "٤٨" },
          ],
        },
        {
          name: "أطباق جانبية وحلويات",
          items: [
            { name: "أرز بالزعفران", desc: "بصل مقلي، لوز محمّص", price: "٣٢" },
            { name: "بطاطا حارة", desc: "بطاطا مقرمشة، كزبرة، فلفل", price: "٢٨" },
            { name: "خبز الفرن", desc: "ساخن، زيت زيتون، ملح بحري", price: "١٦" },
            { name: "تشيز كيك كنافة", desc: "ماء زهر، فستق", price: "٤٢" },
            { name: "مهلبية", desc: "ورد، فستق، بقلاوة مقرمشة", price: "٣٢" },
          ],
        },
      ],
    },
    gallery: [
      {
        src: "/work/naar/mezze.jpg",
        alt: "طبق مقبلات مع حمص وفلافل ولحوم مشوية",
        caption: "لوحة مقبلات لشخصين",
      },
      {
        src: "/work/naar/fish.jpg",
        alt: "فيليه سمك قاروص مشوي مع خضار في طبق داكن",
        caption: "قاروص كامل بالزعتر",
      },
      {
        src: "/work/naar/bar.jpg",
        alt: "بار خشبي دافئ وقاعة طعام في نار",
        caption: "القاعة قبل بدء الخدمة",
      },
    ],
    visit: {
      kicker: "الزيارة",
      title1: "تجدنا في",
      titleEm: "القوز.",
      p1: "خلف صالات العرض في السركال أفنيو، مع بار طويل لعشاء فردي وفناء للأمسيات الباردة. تتوفر مواقف في الأفنيو بعد السادسة مساءً.",
      addressLabel: "العنوان",
      address: "المستودع ١٤، السركال أفنيو، القوز ١، دبي — للتوضيح",
      hoursLabel: "خدمة العشاء",
      hours: [
        { day: "الثلاثاء – الخميس", time: "١٨:٠٠ – ٠٠:٠٠" },
        { day: "الجمعة – السبت", time: "١٨:٠٠ – ٠١:٠٠" },
        { day: "الأحد", time: "١٨:٠٠ – ٢٣:٣٠" },
        { day: "الاثنين", time: "مغلق" },
      ],
      bookingLabel: "الحجوزات",
      bookingTitle: "طاولات عبر الهاتف أو إنستغرام",
      bookingBody: "نحتفظ بنصف القاعة للزيارات بدون حجز. للمجموعات من ستة أشخاص فأكثر، راسلنا قبل يوم ونخطّط المنيو معك.",
      noteLabel: "معلومات مفيدة",
      note: "صفحة نموذج — لا توجد حجوزات أو أرقام هواتف أو عناوين حقيقية. نار مطعم افتراضي صُمّم لعرض التصميم.",
      cta: "احجز طاولة",
    },
    contact: {
      kicker: "نموذج تصميم — نار",
      title1: "تريد موقع مطعم",
      titleEm: "يكاد الزائر يتذوّق طعامه؟",
      body: "أصمّم وأبني مواقع المطاعم التي تضع المنيو والأجواء ومعلومات الحجز أولًا — بالعربية والإنجليزية. أخبرني عن مطعمك وأرد بخطة واضحة وسعر محدد.",
      note: "نموذج من AbdoLabs — نار ليس مطعمًا حقيقيًا.",
      back: "شاهد كل الأعمال",
    },
  },
} as const;

export default async function NaarDemo() {
  const locale = await getLocale();
  const t = copy[locale];
  const navHrefs = ["#fire", "#menu", "#visit"];

  return (
    <div className="al-page">
      <DemoBar
        label={t.barLabel}
        text={t.barText}
        workLabel={t.barWork}
        ctaLabel={t.barCta}
      />

      <div className="dm dm-naar">
        <div className="dm-wrap">
          <nav className="dm-nav nr-nav" aria-label="Naar concept">
            <a href="#top" className="dm-logo nr-logo">
              Naar<span aria-hidden="true">.</span>
            </a>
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

        <header className="nr-hero">
          <div className="dm-wrap nr-hero-grid">
            <div className="nr-hero-copy">
              <span className="dm-kicker">{t.hero.kicker}</span>
              <h1 className="nr-title">
                {t.hero.title1}
                <br />
                <em>{t.hero.titleEm}</em>
              </h1>
              <p className="nr-sub">{t.hero.sub}</p>
              <div className="dm-actions">
                <a className="dm-btn" href="#menu">
                  {t.hero.primary}
                  <ArrowRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="#visit">
                  {t.hero.secondary}
                  <ArrowUpRight />
                </a>
              </div>
              <div className="nr-hero-meta">
                {t.hero.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="nr-collage">
              <div className="nr-collage-main">
                <Image
                  src="/work/naar/room.jpg"
                  alt={t.hero.altRoom}
                  fill
                  priority
                  sizes="(max-width: 900px) 92vw, 48vw"
                />
                <span className="nr-caption">{t.hero.tag}</span>
              </div>
              <div className="nr-collage-small">
                <Image
                  src="/work/naar/grill.jpg"
                  alt={t.hero.altGrill}
                  fill
                  priority
                  sizes="(max-width: 900px) 42vw, 20vw"
                />
              </div>
              <span className="nr-ember" aria-hidden="true" />
            </div>
          </div>
        </header>

        <div className="dm-strip nr-strip">
          <div className="dm-strip-inner">
            {t.strip.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <section className="dm-section nr-fire" id="fire">
          <div className="dm-wrap nr-fire-grid">
            <div className="nr-fire-media">
              <div className="nr-fire-main">
                <Image
                  src="/work/naar/plating.jpg"
                  alt={t.fire.alt}
                  fill
                  sizes="(max-width: 900px) 92vw, 42vw"
                />
              </div>
              <span className="nr-fire-tag">№ 01</span>
            </div>
            <div className="nr-fire-copy">
              <span className="dm-kicker">{t.fire.kicker}</span>
              <h2 className="nr-sec-title">
                {t.fire.title1} <em>{t.fire.titleEm}</em>
              </h2>
              <p>{t.fire.p1}</p>
              <p>{t.fire.p2}</p>
              <dl className="nr-facts">
                {t.fire.facts.map((fact) => (
                  <div key={fact.strong}>
                    <dt>{fact.strong}</dt>
                    <dd>{fact.span}</dd>
                  </div>
                ))}
              </dl>
              <p className="nr-small-note">{t.fire.note}</p>
            </div>
          </div>
        </section>

        <section className="dm-section nr-menu-section" id="menu">
          <div className="dm-wrap">
            <div className="nr-menu-head">
              <div>
                <span className="dm-kicker">{t.menu.kicker}</span>
                <h2 className="nr-sec-title">
                  {t.menu.title1} <em>{t.menu.titleEm}</em>
                </h2>
              </div>
              <p className="nr-menu-note">{t.menu.note}</p>
            </div>

            <div className="nr-menu-panel">
              <div className="nr-menu-grid">
                {t.menu.groups.map((group, groupIndex) => (
                  <div className="nr-menu-group" key={group.name}>
                    <h3>
                      <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                      {group.name}
                    </h3>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <span className="nr-dish">
                            {item.name}
                            <small>{item.desc}</small>
                          </span>
                          <span className="nr-dots" aria-hidden="true" />
                          <span className="nr-price">{item.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="nr-menu-foot">
                <span aria-hidden="true">✦</span> {t.menu.foot}
              </p>
            </div>
          </div>
        </section>

        <section className="dm-section nr-gallery-section">
          <div className="dm-wrap nr-gallery">
            {t.gallery.map((shot, index) => (
              <figure key={shot.src} className={`nr-shot nr-shot--${index + 1}`}>
                <div className="nr-shot-media">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 700px) 92vw, 32vw"
                  />
                </div>
                <figcaption>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="dm-section nr-visit-section" id="visit">
          <div className="dm-wrap nr-visit-grid">
            <div className="nr-visit-copy">
              <span className="dm-kicker">{t.visit.kicker}</span>
              <h2 className="nr-sec-title">
                {t.visit.title1} <em>{t.visit.titleEm}</em>
              </h2>
              <p>{t.visit.p1}</p>
              <div className="nr-address">
                <span>{t.visit.addressLabel}</span>
                <strong>{t.visit.address}</strong>
              </div>
              <div className="nr-booking">
                <span>{t.visit.bookingLabel}</span>
                <h3>{t.visit.bookingTitle}</h3>
                <p>{t.visit.bookingBody}</p>
                <a className="dm-btn" href="#top">
                  {t.visit.cta}
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="nr-visit-side">
              <div className="nr-hours-card">
                <span className="nr-card-label">{t.visit.hoursLabel}</span>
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
              <div className="nr-visit-media">
                <Image
                  src="/work/naar/bar.jpg"
                  alt={t.gallery[2].alt}
                  fill
                  sizes="(max-width: 900px) 92vw, 44vw"
                />
              </div>
              <p className="nr-small-note">
                <strong>{t.visit.noteLabel}:</strong> {t.visit.note}
              </p>
            </div>
          </div>
        </section>
      </div>

      <DemoOutro
        kicker={t.contact.kicker}
        title1={t.contact.title1}
        titleEm={t.contact.titleEm}
        body={t.contact.body}
        ctaLabel={t.barCta}
        workLabel={t.contact.back}
        note={t.contact.note}
      />
    </div>
  );
}
