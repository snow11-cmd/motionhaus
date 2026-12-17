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
  InstagramIcon,
} from "@/components/icons";
import { CONTACT } from "@/lib/contact";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "مواقع للمقاهي والمطاعم في دبي"
        : "Websites for cafés & restaurants in Dubai",
    description:
      locale === "ar"
        ? "مواقع سريعة وثنائية اللغة للمقاهي والمطاعم في دبي: منيو، موقع، ساعات عمل، واتساب وروابط التوصيل. من 400$ (حوالي 1,470 درهم) وخلال 7–10 أيام."
        : "Fast, bilingual websites for cafés and restaurants in Dubai — menu, location, hours, WhatsApp and delivery links. From $400 (≈ AED 1,470), live in 7–10 days.",
  };
}

const copy = {
  en: {
    hero: {
      badge: "For cafés & restaurants in Dubai",
      title1: "Your café lives on Instagram.",
      titleEm: "Is it on Google?",
      sub: "I design and build fast, bilingual websites for cafés and restaurants in Dubai — with your menu, location, hours and WhatsApp in one place.",
      priceLine: "Launch package from $400 (≈ AED 1,470) · Live in 7–10 days",
      primary: "See the café demo",
      secondary: "Message me on Instagram",
      note: "Demo: Nahla Coffee — a concept café I designed and built from scratch.",
      imageTag: "Concept demo — Nahla Coffee, Dubai",
      imageAlt: "Nahla Coffee website concept — café interior in warm light",
    },
    symptoms: {
      kicker: "Sound familiar?",
      title1: "Your customers are looking for you.",
      titleEm: "Make sure they find you.",
      items: [
        "The “menu” link in your bio opens a photo from 2023.",
        "Your old website shows a 404 error — or a “coming soon” page.",
        "People DM you every day asking for the location and closing time.",
        "Competitors show up on Google Maps. You don't.",
        "Delivery links, menu and photos are scattered across five different apps.",
      ],
      closer:
        "A good website fixes all of this in one place — and it doesn't need to cost like an agency project.",
    },
    offer: {
      kicker: "The café package",
      title1: "One clear price.",
      titleEm: "Everything a café needs.",
      name: "Café Launch",
      price: "$400",
      aed: "≈ AED 1,470",
      timeline: "7–10 days",
      desc: "A complete one-page website, designed around your café — in English and Arabic.",
      features: [
        "One-page website designed for your brand — no template",
        "Arabic + English, with proper right-to-left layout",
        "Your menu, organised to read easily on a phone",
        "Hours, address, Google Maps and click-to-call",
        "WhatsApp button for orders and questions",
        "Links to Talabat, Deliveroo, Careem or any delivery app",
        "Instagram link and your best photos",
        "Local SEO setup so Google can find you",
        "One revision round and launch on your domain",
      ],
      sideTitle: "How payment works",
      sideItems: [
        "50% to book your slot, 50% before launch",
        "Domain and hosting registered in your name, billed at cost",
        "No monthly fees, no lock-in",
        "Fixed quote in writing before I start",
      ],
      sideNote:
        "Need more than one page, online booking or two branches? The Studio package is $800 (≈ AED 2,940).",
      sideCta: "See all pricing",
    },
    demo: {
      kicker: "See it before you commit",
      title1: "This is Nahla Coffee —",
      titleEm: "a café concept I built from scratch.",
      body: "Open the demo on your phone. Try the menu, check the hours, see how the Arabic and English work. It's a fictional café, built to show exactly what your website could feel like.",
      bullets: [
        "Menu designed for mobile",
        "English & Arabic",
        "Visit info & maps",
        "Works on any phone",
      ],
      cta: "Open the café demo",
      secondary: "Or preview Naar, the restaurant concept",
      note: "Want a tailored preview for your café first? I can mock up your homepage before you commit.",
      alt: "Nahla Coffee concept — plated breakfast and coffee",
    },
    process: {
      kicker: "How it works",
      title1: "From menu to live",
      titleEm: "in about a week.",
      steps: [
        {
          title: "Send your menu & photos",
          body: "On Instagram or email. Three or four good photos and your menu are enough to start.",
        },
        {
          title: "I design, write & build",
          body: "You get a preview link in a few days. Tell me what to change, once, and I make it.",
        },
        {
          title: "We go live",
          body: "Your domain, your site, your accounts. I set up Google and hand you the keys.",
        },
      ],
    },
    trust: {
      kicker: "Who you're working with",
      title1: "A designer who builds,",
      titleEm: "not an agency with layers.",
      body: "I'm Abdo Osmani, an independent web designer and developer. I work with a small number of clients at a time so every site gets proper attention. You talk to me directly — from the first message to launch day.",
      points: [
        "No account managers",
        "No page-builder templates",
        "No AI-generated filler",
        "You own the website and the domain",
      ],
      cta: "More about me",
    },
    faq: {
      kicker: "Café questions",
      title1: "Before you say yes.",
      hourLabel: "Opening hours",
      items: [
        {
          q: "I only have Instagram. Can I still get a website?",
          a: "Yes — that's who this is for. Send me your logo (or just your name), a few photos and your menu on Instagram or email. I'll take it from there.",
        },
        {
          q: "Can customers order directly through the website?",
          a: "The $400 Café Launch sends orders to your WhatsApp and links to your delivery apps. A full ordering system with online payment is a bigger project and quoted separately.",
        },
        {
          q: "Is Arabic really included?",
          a: "Yes. I design both English and Arabic together with correct right-to-left layout — not a translation widget or a flipped copy.",
        },
        {
          q: "What do I need to pay for separately?",
          a: "The domain (usually a small yearly fee) and hosting, both registered in your name and billed at cost. Nothing else is hidden.",
        },
        {
          q: "How do I pay from Dubai?",
          a: "50% deposit to start and 50% before launch. Payment by Stripe or bank transfer. Prices are in USD; the AED amounts shown are indicative at about 3.67 AED per USD.",
        },
        {
          q: "What if I need changes after launch?",
          a: "The Launch package includes one revision round before launch. After launch, small changes can be done for a simple hourly fee or a small monthly care plan.",
        },
      ],
    },
    contact: {
      kicker: "Next step",
      title1: "Send me your café",
      titleEm: "and I'll send a plan.",
      body: "Tell me the name of your café, your area in Dubai and what's not working with your current site or Instagram. I'll reply within one working day.",
      subject: "Café website — Dubai",
      note: "No pushy calls, no contracts with small print. Just a clear answer and a fixed price.",
      back: "See other industries I work with",
    },
  },
  ar: {
    hero: {
      badge: "للمقاهي والمطاعم في دبي",
      title1: "مقهاك موجود على إنستغرام.",
      titleEm: "لكن هل يجده عملاؤك على قوقل؟",
      sub: "أصمّم وأبني مواقع سريعة وثنائية اللغة (عربي/إنجليزي) للمقاهي والمطاعم في دبي — المنيو والموقع وساعات العمل والواتساب في مكان واحد.",
      priceLine: "باقة الإطلاق من 400$ (حوالي 1,470 درهم) · جاهز خلال 7–10 أيام",
      primary: "شاهد نموذج المقهى",
      secondary: "راسلني على إنستغرام",
      note: "النموذج: نهلة كوفي — مقهى افتراضي صمّمته وبنيتُه من الصفر.",
      imageTag: "نموذج — نهلة كوفي، دبي",
      imageAlt: "نموذج موقع نهلة كوفي — مقهى بإضاءة دافئة",
    },
    symptoms: {
      kicker: "هل يبدو هذا مألوفًا؟",
      title1: "عملاؤك يبحثون عنك.",
      titleEm: "تأكد أنهم يجدونك.",
      items: [
        "رابط «المنيو» في البايو يفتح صورة من 2023.",
        "موقعك القديم يظهر خطأ 404 — أو صفحة «قريبًا».",
        "الناس تراسلك كل يوم تسأل عن الموقع ووقت الإغلاق.",
        "منافسوك يظهرون على خرائط قوقل، وأنت لا.",
        "روابط التوصيل والمنيو والصور موزعة على خمس تطبيقات مختلفة.",
      ],
      closer:
        "موقع جيد يحل كل هذا في مكان واحد — وبسعر لا يشبه أسعار الوكالات.",
    },
    offer: {
      kicker: "باقة المقاهي",
      title1: "سعر واحد واضح.",
      titleEm: "كل ما يحتاجه مقهى.",
      name: "إطلاق المقهى",
      price: "$400",
      aed: "≈ 1,470 درهم",
      timeline: "7–10 أيام",
      desc: "موقع كامل من صفحة واحدة، مصمّم حول مقهاك — بالعربية والإنجليزية.",
      features: [
        "موقع من صفحة واحدة مصمّم لعلامتك — بلا قوالب",
        "عربي + إنجليزي بتخطيط صحيح من اليمين لليسار",
        "منيوك منظّم وسهل القراءة على الجوال",
        "ساعات العمل والعنوان وخرائط قوقل والاتصال بضغطة",
        "زر واتساب للطلبات والاستفسارات",
        "روابط تطبيقات التوصيل: طلبات، كريم، دليفري أو أي تطبيق",
        "رابط إنستغرام وأفضل صورك",
        "إعداد أساسي للظهور في بحث قوقل",
        "جولة مراجعة واحدة والإطلاق على نطاقك",
      ],
      sideTitle: "كيف يتم الدفع",
      sideItems: [
        "50% لحجز موعدك، و50% قبل الإطلاق",
        "النطاق والاستضافة باسمك وبسعر التكلفة",
        "بلا رسوم شهرية وبلا ارتباط طويل",
        "عرض سعر ثابت مكتوب قبل البدء",
      ],
      sideNote:
        "تحتاج أكثر من صفحة أو حجزًا إلكترونيًا أو فرعين؟ باقة الاستوديو بـ 800$ (حوالي 2,940 درهم).",
      sideCta: "شاهد كل الأسعار",
    },
    demo: {
      kicker: "شاهده قبل أن تلتزم",
      title1: "هذا نموذج نهلة كوفي —",
      titleEm: "مقهى افتراضي بنيتُه من الصفر.",
      body: "افتح النموذج على جوالك. جرّب المنيو، شاهد ساعات العمل، ولاحظ كيف تعمل العربية والإنجليزية معًا. المقهى افتراضي، بُني ليريك كيف يمكن أن يبدو موقعك.",
      bullets: [
        "منيو مصمم للجوال",
        "عربي وإنجليزي",
        "الموقع والخرائط",
        "يعمل على أي هاتف",
      ],
      cta: "افتح نموذج المقهى",
      secondary: "أو عاين «نار»، نموذج المطعم",
      note: "تريد نموذجًا مخصصًا لمقهاك أولًا؟ أستطيع تجهيز واجهة تجريبية قبل أن تلتزم.",
      alt: "نموذج نهلة كوفي — فطور وقهوة",
    },
    process: {
      kicker: "كيف نعمل",
      title1: "من المنيو إلى الإطلاق",
      titleEm: "خلال أسبوع تقريبًا.",
      steps: [
        {
          title: "أرسل المنيو والصور",
          body: "على إنستغرام أو البريد. ثلاث أو أربع صور جيدة ومنيوك يكفيان للبدء.",
        },
        {
          title: "أصمّم وأكتب وأبني",
          body: "يصلك رابط معاينة خلال أيام. أخبرني بما تريد تغييره، مرة واحدة، وأعدّله.",
        },
        {
          title: "ننطلق",
          body: "نطاقك، موقعك، حساباتك. أضبط الظهور على قوقل وأسلّمك المفاتيح.",
        },
      ],
    },
    trust: {
      kicker: "من ستعمل معه",
      title1: "مصمم يبني بنفسه،",
      titleEm: "لا وكالة بطبقات.",
      body: "أنا عبدو عثماني، مصمم ومطوّر مواقع مستقل. أعمل مع عدد محدود من العملاء في الوقت نفسه كي يحصل كل موقع على اهتمام حقيقي. تتحدث معي مباشرة من أول رسالة حتى يوم الإطلاق.",
      points: [
        "بلا مديري حسابات",
        "بلا قوالب جاهزة",
        "بلا محتوى مولّد بالذكاء الاصطناعي",
        "الموقع والنطاق ملكك",
      ],
      cta: "المزيد عني",
    },
    faq: {
      kicker: "أسئلة أصحاب المقاهي",
      title1: "قبل أن تقول نعم.",
      hourLabel: "ساعات العمل",
      items: [
        {
          q: "عندي إنستغرام فقط. هل يمكنني الحصول على موقع؟",
          a: "نعم، هذه الصفحة صُممت لهذا تحديدًا. أرسل لي شعارك (أو اسمك فقط)، وبعض الصور، والمنيو على إنستغرام أو البريد، وأتولى الباقي.",
        },
        {
          q: "هل يمكن للعملاء الطلب مباشرة من الموقع؟",
          a: "باقة إطلاق المقهى بـ 400$ تحوّل الطلبات إلى واتساب وتضع روابط تطبيقات التوصيل. نظام طلب كامل مع دفع إلكتروني مشروع أكبر ويُسعّر بشكل منفصل.",
        },
        {
          q: "هل العربية مشمولة فعلًا؟",
          a: "نعم. أصمّم الإنجليزية والعربية معًا بتخطيط صحيح من اليمين لليسار — لا أداة ترجمة ولا نسخة مقلوبة.",
        },
        {
          q: "ما الذي أدفعه بشكل منفصل؟",
          a: "النطاق (عادة رسم سنوي بسيط) والاستضافة، وكلاهما باسمك وبسعر التكلفة. لا توجد تكاليف مخفية أخرى.",
        },
        {
          q: "كيف أدفع من دبي؟",
          a: "50% دفعة أولى للبدء و50% قبل الإطلاق. الدفع عبر Stripe أو تحويل بنكي. الأسعار بالدولار، ومبالغ الدرهم المعروضة تقريبية بسعر 3.67 درهم للدولار.",
        },
        {
          q: "وماذا لو احتجت تعديلات بعد الإطلاق؟",
          a: "باقة الإطلاق تشمل جولة مراجعة واحدة قبل النشر. بعد الإطلاق يمكن إجراء التعديلات الصغيرة بأجر بسيط بالساعة أو بخطة متابعة شهرية صغيرة.",
        },
      ],
    },
    contact: {
      kicker: "الخطوة التالية",
      title1: "أرسل لي اسم مقهاك",
      titleEm: "وأرسل لك خطة.",
      body: "أخبرني باسم مقهاك ومنطقتك في دبي وما لا يعجبك في موقعك الحالي أو حسابك. أرد خلال يوم عمل واحد.",
      subject: "موقع مقهى — دبي",
      note: "بلا مكالمات ملحّة ولا عقود بحروف صغيرة. فقط جواب واضح وسعر ثابت.",
      back: "شاهد مجالات أخرى أعمل معها",
    },
  },
} as const;

export default async function CafesPage() {
  const locale = await getLocale();
  const t = copy[locale];

  return (
    <div className="al-page al-cafes">
      <section className="cf-hero">
        <div className="al-wrap">
          <div className="cf-hero-grid">
            <div className="cf-hero-copy">
              <span className="cf-badge">
                <i aria-hidden="true" />
                {t.hero.badge}
              </span>
              <h1 className="cf-hero-title">
                {t.hero.title1}
                <em>{t.hero.titleEm}</em>
              </h1>
              <p className="cf-hero-sub">{t.hero.sub}</p>
              <div className="cf-hero-actions">
                <Link
                  className="al-btn al-btn--cream"
                  href="/work/nahla-coffee"
                >
                  {t.hero.primary}
                  <ArrowUpRight />
                </Link>
                <a
                  className="al-btn al-btn--outline-light"
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <InstagramIcon />
                  {t.hero.secondary}
                </a>
              </div>
              <p className="cf-price-line">{t.hero.priceLine}</p>
              <span className="cf-hero-note">{t.hero.note}</span>
            </div>

            <div className="cf-hero-visual">
              <div className="cf-browser">
                <div className="cf-browser-bar">
                  <span className="cf-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>nahlacoffee.example</span>
                  <span className="cf-live">
                    <i aria-hidden="true" />
                    {locale === "ar" ? "نموذج حي" : "Live demo"}
                  </span>
                </div>
                <div className="cf-browser-media">
                  <Image
                    src="/work/nahla/hero.jpg"
                    alt={t.hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 900px) 92vw, 50vw"
                  />
                </div>
              </div>
              <span className="cf-visual-tag">{t.hero.imageTag}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cf-section cf-symptoms">
        <div className="al-wrap cf-two-col">
          <div className="cf-heading">
            <span className="al-kicker">{t.symptoms.kicker}</span>
            <h2 className="cf-h2">
              {t.symptoms.title1}
              <em>{t.symptoms.titleEm}</em>
            </h2>
          </div>
          <div>
            <ul className="cf-pains">
              {t.symptoms.items.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">×</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="cf-closer">{t.symptoms.closer}</p>
          </div>
        </div>
      </section>

      <section className="cf-section cf-offer">
        <div className="al-wrap">
          <div className="cf-heading cf-heading--center">
            <span className="al-kicker">{t.offer.kicker}</span>
            <h2 className="cf-h2">
              {t.offer.title1}
              <em>{t.offer.titleEm}</em>
            </h2>
          </div>

          <div className="cf-offer-grid">
            <div className="cf-offer-card">
              <div className="cf-offer-card-head">
                <h3>{t.offer.name}</h3>
                <p>{t.offer.desc}</p>
              </div>
              <ul className="cf-offer-list">
                {t.offer.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="cf-offer-side">
              <div className="cf-offer-price">
                <strong>{t.offer.price}</strong>
                <span>{t.offer.aed}</span>
              </div>
              <span className="cf-offer-time">
                {locale === "ar" ? "جاهز خلال" : "Live in"} {t.offer.timeline}
              </span>
              <hr />
              <h4>{t.offer.sideTitle}</h4>
              <ul>
                {t.offer.sideItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="cf-offer-note">{t.offer.sideNote}</p>
              <Link className="al-btn al-btn--cream" href="/pricing">
                {t.offer.sideCta}
                <ArrowRight />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="cf-section cf-demo">
        <div className="al-wrap cf-demo-grid">
          <div className="cf-demo-media">
            <Image
              src="/work/nahla/breakfast.jpg"
              alt={t.demo.alt}
              fill
              sizes="(max-width: 900px) 92vw, 46vw"
            />
            <span>{t.hero.imageTag}</span>
          </div>
          <div className="cf-demo-copy">
            <span className="al-kicker al-kicker--light">{t.demo.kicker}</span>
            <h2 className="cf-h2 cf-h2--light">
              {t.demo.title1}
              <em>{t.demo.titleEm}</em>
            </h2>
            <p>{t.demo.body}</p>
            <ul className="cf-demo-bullets">
              {t.demo.bullets.map((bullet) => (
                <li key={bullet}>
                  <CheckIcon />
                  {bullet}
                </li>
              ))}
            </ul>
            <Link
              className="al-btn al-btn--cream"
              href="/work/nahla-coffee"
            >
              {t.demo.cta}
              <ArrowUpRight />
            </Link>
            <Link className="cf-demo-alt" href="/work/naar">
              {t.demo.secondary}
              <ArrowUpRight />
            </Link>
            <span className="cf-demo-note">{t.demo.note}</span>
          </div>
        </div>
      </section>

      <section className="cf-section cf-process">
        <div className="al-wrap">
          <div className="cf-heading">
            <span className="al-kicker">{t.process.kicker}</span>
            <h2 className="cf-h2">
              {t.process.title1}
              <em>{t.process.titleEm}</em>
            </h2>
          </div>
          <ol className="cf-steps">
            {t.process.steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cf-section cf-trust">
        <div className="al-wrap cf-two-col">
          <div className="cf-heading">
            <span className="al-kicker">{t.trust.kicker}</span>
            <h2 className="cf-h2">
              {t.trust.title1}
              <em>{t.trust.titleEm}</em>
            </h2>
          </div>
          <div className="cf-trust-copy">
            <p>{t.trust.body}</p>
            <ul>
              {t.trust.points.map((point) => (
                <li key={point}>
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/about" className="al-text-link">
              {t.trust.cta}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="cf-section cf-faq">
        <div className="al-wrap">
          <div className="cf-heading">
            <span className="al-kicker">{t.faq.kicker}</span>
            <h2 className="cf-h2">{t.faq.title1}</h2>
          </div>
          <div className="al-faq-list">
            {t.faq.items.map((item, index) => (
              <details className="al-faq-item" key={item.q}>
                <summary>
                  <span className="al-faq-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.q}</h3>
                  <span className="al-faq-plus" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="al-contact" id="contact">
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
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
