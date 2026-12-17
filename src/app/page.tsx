/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
} from "@/components/icons";
import { workProjects } from "@/data/work";
import { getLocale } from "@/lib/locale-server";

const copy = {
  en: {
    hero: {
      metaLeft: "Independent web designer & developer",
      metaMid: "Algiers · working worldwide",
      metaRight: "Booking new projects",
      kicker:
        "Websites for cafés, clinics, clothing labels and everything in between",
      title1: "A website that makes people trust you",
      titleEm: "before they call.",
      sub: "I'm Abdo Osmani. I design and build fast, clear, bilingual websites for small businesses — from $400, live in one to three weeks.",
      primary: "See the work",
      secondary: "Email me",
      shots: [
        "Nahla Coffee — café concept",
        "Naar — restaurant concept",
        "Sila — 3D fashion concept",
      ],
      facts: [
        "Fixed quote before we start",
        "English & Arabic, built properly",
        "You own the site and the domain",
        "One designer and developer — me",
      ],
    },
    work: {
      kicker: "01 — Selected work",
      title1: "Six concept builds.",
      titleEm: "Six different jobs to do.",
      body: "Self-initiated concept builds — real, working pages I designed and coded from scratch to show how I think across industries. Open them, scroll them, judge the details.",
      open: "Open live",
      allLink: "See all work",
      note: "Client projects are added here as they launch.",
      prompt: "Want to see a project for your industry?",
      promptLink: "Tell me what you do",
    },
    industries: {
      kicker: "02 — Who I build for",
      title1: "If your customers search for it,",
      titleEm: "it deserves a real website.",
      lead: "Different businesses need different things from a website. I start with what your customer actually needs to do — call, book, order, visit, browse — and build around that.",
      items: [
        {
          title: "Cafés & restaurants",
          body: "Menu, map, hours, WhatsApp and delivery links — all in one place.",
        },
        {
          title: "Clinics & hospitals",
          body: "Services, doctors, appointment info and directions that reassure patients.",
        },
        {
          title: "Clothing & retail",
          body: "Lookbooks, collections and catalogues that feel like your brand, not a marketplace.",
        },
        {
          title: "Salons & spas",
          body: "Service menus, prices, booking and a gallery that shows your work.",
        },
        {
          title: "Property & local services",
          body: "Clear offers, trust signals and enquiry forms that reach you directly.",
        },
        {
          title: "Studios & freelancers",
          body: "Portfolio, process and rates for people who sell their craft.",
        },
      ],
      moreBefore: "Something else entirely? A school, a law firm, a bakery, a factory —",
      moreLink: "tell me what your business does.",
    },
    services: {
      kicker: "03 — What I do",
      title1: "Design and code,",
      titleEm: "from one pair of hands.",
      lead: "You don't need an agency, three freelancers and a project manager. You need one person who understands the business, designs the page and ships it properly.",
      items: [
        {
          title: "Website design",
          body: "Structure, layout, typography and visual direction built around what you actually sell. No page builders, no recycled themes.",
        },
        {
          title: "Front-end development",
          body: "Hand-coded, responsive and fast on real phones. React, Next.js and TypeScript — accessible by default.",
        },
        {
          title: "English & Arabic",
          body: "Both languages designed together, with proper right-to-left layout and comfortable Arabic typography.",
        },
        {
          title: "Launch & handover",
          body: "Domain, hosting, analytics and search setup. The site and accounts stay in your name — you own everything.",
        },
      ],
    },
    process: {
      kicker: "04 — How it works",
      title1: "A simple process,",
      titleEm: "with no black box.",
      lead: "You always know what is happening, what you need to send me, and when the next step arrives.",
      steps: [
        {
          time: "First reply within 1 working day",
          title: "We talk",
          body: "You tell me about the business, your customers and what is missing. I reply with a fixed price, a clear scope and a timeline in writing.",
        },
        {
          time: "2–4 days",
          title: "Design",
          body: "I design the first full page around your real content. You review it with me and we tune one direction until it feels right.",
        },
        {
          time: "3–7 days",
          title: "Build",
          body: "I code every page, test it on phones and desktop, and check links, forms, speed and accessibility before launch.",
        },
        {
          time: "1 day",
          title: "Launch",
          body: "The site goes live on your domain. You get a short handover and support after launch — and I stay reachable.",
        },
      ],
    },
    pricing: {
      kicker: "05 — Pricing",
      title1: "Honest prices,",
      titleEm: "agreed before we start.",
      lead: "Pick a starting point. If your project needs more, I quote it clearly in writing — never after the invoice arrives.",
      flag: "Most small businesses start here",
      cardCta: "See what's included",
      plans: [
        {
          name: "Launch",
          label: "01 / One page",
          price: "$400",
          aed: "≈ AED 1,470",
          desc: "For a new business or one clear offer.",
          items: [
            "One-page custom design",
            "Mobile-first responsive build",
            "Contact, map & social links",
            "Live in 1–2 weeks",
          ],
          featured: true,
        },
        {
          name: "Studio",
          label: "02 / Up to four pages",
          price: "$800",
          aed: "≈ AED 2,940",
          desc: "For a business that needs room for services, work and contact.",
          items: [
            "Up to four pages, one system",
            "Custom layout & typography",
            "Scroll and hover detail",
            "Live in 2–3 weeks",
          ],
          featured: false,
        },
        {
          name: "Larger builds",
          label: "03 / From $1,200",
          price: "From $1,200",
          aed: "≈ AED 4,410+",
          desc: "For bigger launches, booking flows, bilingual catalogues and 3D.",
          items: [
            "Orbit, Motion & Signature tiers",
            "Custom motion & 3D scenes",
            "CMS and integrations",
            "Quoted after a short call",
          ],
          featured: false,
        },
      ],
      note: "Prices in USD. 50% deposit to book, 50% before launch. Domain and hosting at cost. Dubai clients: Launch is about AED 1,470.",
    },
    about: {
      kicker: "06 — About",
      title1: "You'll work with me,",
      titleEm: "not an account manager.",
      p1: "I'm Abdo Osmani, a web designer and front-end developer based in Algiers. I started AbdoLabs to do the whole job myself: understand the business, write and structure the content, design the pages and build them in code.",
      p2: "I work in English and Arabic, keep my prices public, and care about the details most people feel but never mention — page speed on a phone, readable type, clear buttons, a form that actually reaches you.",
      link: "More about how I work",
      cardName: "Abdo Osmani",
      cardRole: "Designer & developer · Algiers, Algeria",
      cardNote: "Working remotely with businesses in the Gulf, Europe and beyond.",
      cardLanguages: "English · العربية",
    },
    faq: {
      kicker: "07 — Questions",
      title1: "The things people ask",
      titleEm: "before hiring me.",
      items: [
        {
          q: "How much does a website cost?",
          a: "Websites start at $400 for a focused one-page build. The final price depends on the number of pages and features, and you receive it in writing before any work starts.",
        },
        {
          q: "How long will it take?",
          a: "Launch takes 1–2 weeks and Studio 2–3 weeks. Larger builds take 3–8 weeks depending on scope. The clock starts when the deposit clears and your content is ready.",
        },
        {
          q: "What do I need to prepare?",
          a: "Your logo, photos, menu or list of services, address and opening hours, plus two or three websites you like. If your copy isn't ready, I'll help you structure it.",
        },
        {
          q: "Can my site be in Arabic and English?",
          a: "Yes. Both languages are designed together with proper right-to-left layout and Arabic typography — not a translation button stuck on top.",
        },
        {
          q: "Do you use templates or AI to build sites?",
          a: "No. Every site is designed and written in code from scratch — no page builders, no recycled themes, no generated pages. I may use tools to speed up research or debugging, but the design and decisions are mine.",
        },
        {
          q: "What happens after launch?",
          a: "The website, domain and accounts stay in your name. I hand over with a short walkthrough, include the support listed in your tier, and can stay available for updates on a small monthly retainer.",
        },
        {
          q: "How do payments work?",
          a: "A 50% deposit secures your slot and the balance is due before launch. Payments are accepted by Stripe or bank transfer, in USD.",
        },
      ],
    },
    contact: {
      kicker: "Next step",
      title1: "Tell me what",
      titleEm: "you're building.",
      body: "Send your business name, what you do and what you need. I read every message myself and reply within one working day — with honest next steps, even if I'm not the right fit.",
      note: "Prefer Instagram? DM me — I check it daily.",
      subject: "Project enquiry — tell me about your business",
      cafes: "Running a café or restaurant in Dubai? See the café page",
    },
  },
  ar: {
    hero: {
      metaLeft: "مصمم ومطوّر مواقع مستقل",
      metaMid: "الجزائر · أعمل عن بُعد مع عملاء حول العالم",
      metaRight: "متاح لمشاريع جديدة",
      kicker:
        "مواقع للمقاهي والعيادات وعلامات الملابس… ولأي عمل بينها",
      title1: "موقع يجعل الناس يثقون بك",
      titleEm: "قبل أن يتصلوا.",
      sub: "أنا عبدو عثماني. أصمّم وأبني مواقع سريعة وواضحة وثنائية اللغة للأعمال الصغيرة — تبدأ من 400$ وتُطلق خلال أسبوع إلى ثلاثة أسابيع.",
      primary: "شاهد الأعمال",
      secondary: "راسلني",
      shots: [
        "نهلة كوفي — نموذج مقهى",
        "نار — نموذج مطعم",
        "صلة — نموذج أزياء ثلاثي الأبعاد",
      ],
      facts: [
        "سعر ثابت قبل البدء",
        "عربي وإنجليزي مبنيان كما يجب",
        "الموقع والنطاق ملكك",
        "مصمم ومطوّر واحد: أنا",
      ],
    },
    work: {
      kicker: "٠١ — أعمال مختارة",
      title1: "ستة نماذج.",
      titleEm: "وست مشكلات مختلفة.",
      body: "نماذج أعمال طوّرتها بنفسي — صفحات حقيقية تعمل، صمّمتها وبرمجتها من الصفر لأريك كيف أفكّر في مجالات مختلفة. افتحها، تصفّحها، واحكم على التفاصيل.",
      open: "افتح النموذج",
      allLink: "شاهد كل الأعمال",
      note: "تُضاف مشاريع العملاء هنا فور إطلاقها.",
      prompt: "تريد رؤية مشروع في مجالك؟",
      promptLink: "أخبرني عن عملك",
    },
    industries: {
      kicker: "٠٢ — لمن أبني",
      title1: "إذا كان عملاؤك يبحثون عنه،",
      titleEm: "فهو يستحق موقعًا حقيقيًا.",
      lead: "كل نشاط يحتاج شيئًا مختلفًا من موقعه. أبدأ بما يحتاجه عميلك فعلًا — اتصال، حجز، طلب، زيارة، تصفّح — ثم أبني حول ذلك.",
      items: [
        {
          title: "المقاهي والمطاعم",
          body: "المنيو والموقع وساعات العمل والواتساب وروابط التوصيل في مكان واحد.",
        },
        {
          title: "العيادات والمستشفيات",
          body: "الخدمات والأطباء ومواعيد الزيارة والاتجاهات بما يطمئن المريض.",
        },
        {
          title: "الملابس والتجزئة",
          body: "لوك بوك وتشكيلات وكتالوجات تحمل روح علامتك، لا تشبه القوالب الجاهزة.",
        },
        {
          title: "الصالونات والسبا",
          body: "قائمة الخدمات والأسعار والحجز ومعرض يبرز جودة عملك.",
        },
        {
          title: "العقار والخدمات المحلية",
          body: "عروض واضحة وإشارات ثقة ونماذج تواصل تصلك مباشرة.",
        },
        {
          title: "الاستوديوهات والمستقلون",
          body: "أعمالك وطريقتك وأسعارك لمن يقدّر الحرفة.",
        },
      ],
      moreBefore: "مجال آخر تمامًا؟ مدرسة، مكتب محاماة، مخبز، مصنع —",
      moreLink: "أخبرني عن عملك.",
    },
    services: {
      kicker: "٠٣ — ماذا أفعل",
      title1: "تصميم وكود،",
      titleEm: "من يدين اثنتين.",
      lead: "لست بحاجة إلى وكالة وثلاثة مستقلين ومدير مشروع. تحتاج شخصًا واحدًا يفهم العمل، يصمّم الصفحة، ويطلقها كما يجب.",
      items: [
        {
          title: "تصميم الموقع",
          body: "هيكلة وتخطيط وطباعة واتجاه بصري مبني حول ما تبيعه فعلًا. بلا قوالب جاهزة ولا صفحات مولّدة.",
        },
        {
          title: "تطوير الواجهة",
          body: "كود مكتوب يدويًا، متجاوب وسريع على الهواتف الحقيقية. React وNext.js وTypeScript، مع أساس متاح للجميع.",
        },
        {
          title: "العربية والإنجليزية",
          body: "اللغتان تُصمَّمان معًا، باتجاه صحيح من اليمين لليسار وخط عربي مريح للقراءة.",
        },
        {
          title: "الإطلاق والتسليم",
          body: "النطاق والاستضافة والتحليلات وإعداد الظهور في البحث. الموقع والحسابات تبقى باسمك — تملك كل شيء.",
        },
      ],
    },
    process: {
      kicker: "٠٤ — كيف نعمل",
      title1: "خطوات واضحة،",
      titleEm: "بلا صندوق أسود.",
      lead: "تعرف دائمًا ما يحدث، وما تحتاج إرساله لي، ومتى تصلك الخطوة التالية.",
      steps: [
        {
          time: "أول رد خلال يوم عمل",
          title: "نتحدّث",
          body: "تخبرني عن عملك وعملائك وما ينقص موقعك. أرد عليك بسعر ثابت ونطاق واضح وجدول زمني مكتوب.",
        },
        {
          time: "٢–٤ أيام",
          title: "التصميم",
          body: "أصمّم الصفحة الأولى كاملة بمحتواك الحقيقي. تراجعها معي ونضبط الاتجاه حتى يصبح كما تريده.",
        },
        {
          time: "٣–٧ أيام",
          title: "البناء",
          body: "أكتب كود كل صفحة، وأختبرها على الجوال والحاسوب، وأفحص الروابط والنماذج والسرعة وإمكانية الوصول قبل الإطلاق.",
        },
        {
          time: "يوم واحد",
          title: "الإطلاق",
          body: "ينطلق الموقع على نطاقك. تحصل على جولة تسليم قصيرة ودعم بعد الإطلاق — وأبقى متاحًا للتواصل.",
        },
      ],
    },
    pricing: {
      kicker: "٠٥ — الأسعار",
      title1: "أسعار صريحة،",
      titleEm: "نتفق عليها قبل البدء.",
      lead: "اختر نقطة البداية. إن كان مشروعك يحتاج أكثر، أرسل لك عرضًا مكتوبًا وواضحًا — لا مفاجآت بعد الفاتورة.",
      flag: "معظم الأعمال الصغيرة تبدأ من هنا",
      cardCta: "اعرف ما يشمله",
      plans: [
        {
          name: "الإطلاق",
          label: "٠١ / صفحة واحدة",
          price: "$400",
          aed: "≈ 1,470 درهم",
          desc: "لعمل جديد أو عرض واحد واضح.",
          items: [
            "تصميم صفحة واحدة مخصصة",
            "بناء متجاوب يبدأ من الجوال",
            "تواصل وخريطة وروابط اجتماعية",
            "جاهز خلال ١–٢ أسبوع",
          ],
          featured: true,
        },
        {
          name: "الاستوديو",
          label: "٠٢ / حتى أربع صفحات",
          price: "$800",
          aed: "≈ 2,940 درهم",
          desc: "لعمل يحتاج مساحة للخدمات والأعمال والتواصل.",
          items: [
            "حتى أربع صفحات بنظام واحد",
            "تخطيط وطباعة مخصصة",
            "تفاصيل حركة عند التمرير والتفاعل",
            "جاهز خلال ٢–٣ أسابيع",
          ],
          featured: false,
        },
        {
          name: "مشاريع أكبر",
          label: "٠٣ / من $1,200",
          price: "من $1,200",
          aed: "≈ 4,410 درهم فأكثر",
          desc: "لإطلاقات أكبر، أنظمة حجز، كتالوجات ثنائية اللغة وثلاثي الأبعاد.",
          items: [
            "فئات Orbit وMotion وSignature",
            "حركة ومشاهد ثلاثية الأبعاد",
            "نظام إدارة محتوى وتكاملات",
            "عرض سعر بعد مكالمة قصيرة",
          ],
          featured: false,
        },
      ],
      note: "الأسعار بالدولار الأمريكي. دفعة 50% للحجز و50% قبل الإطلاق. النطاق والاستضافة بسعر التكلفة. لعملاء دبي: الإطلاق حوالي 1,470 درهم.",
    },
    about: {
      kicker: "٠٦ — عني",
      title1: "ستتعامل معي أنا،",
      titleEm: "لا مع مدير حسابات.",
      p1: "أنا عبدو عثماني، مصمم ومطوّر واجهات أمامية من الجزائر. أطلقت AbdoLabs لأتولى العمل كله بنفسي: أفهم النشاط، وأرتّب المحتوى وأكتبه، وأصمّم الصفحات، ثم أبنيها بالكود.",
      p2: "أعمل بالعربية والإنجليزية، وأنشر أسعاري بوضوح، وأهتم بالتفاصيل التي يشعر بها الناس دون أن يذكروها — سرعة الصفحة على الهاتف، خط مقروء، أزرار واضحة، ونموذج تواصل يصلك فعلًا.",
      link: "اعرف المزيد عن طريقة عملي",
      cardName: "عبدو عثماني",
      cardRole: "مصمم ومطوّر · الجزائر",
      cardNote: "أعمل عن بُعد مع أعمال في الخليج وأوروبا وخارجها.",
      cardLanguages: "العربية · English",
    },
    faq: {
      kicker: "٠٧ — أسئلة",
      title1: "ما يسألني عنه الناس",
      titleEm: "قبل أن يبدؤوا.",
      items: [
        {
          q: "كم يكلّف الموقع؟",
          a: "تبدأ المواقع من 400$ لصفحة واحدة مركّزة. السعر النهائي يعتمد على عدد الصفحات والمزايا، وتصلك النسخة المكتوبة قبل بدء أي عمل.",
        },
        {
          q: "كم يستغرق التنفيذ؟",
          a: "الإطلاق يستغرق 1–2 أسبوع، والاستوديو 2–3 أسابيع. المشاريع الأكبر تستغرق 3–8 أسابيع حسب النطاق. يبدأ العدّ عند وصول الدفعة وجاهزية المحتوى.",
        },
        {
          q: "ماذا أحتاج أن أجهّز؟",
          a: "شعارك، صورك، المنيو أو قائمة الخدمات، العنوان وساعات العمل، ورابطين أو ثلاثة لمواقع تعجبك. إن لم تكن النصوص جاهزة، أساعدك في ترتيبها.",
        },
        {
          q: "هل يمكن أن يكون الموقع بالعربية والإنجليزية؟",
          a: "نعم. اللغتان تُصمَّمان معًا باتجاه صحيح من اليمين لليسار وطباعة عربية مريحة — لا زر ترجمة ملحقًا فوق الصفحة.",
        },
        {
          q: "هل تستخدم قوالب أو ذكاءً اصطناعيًا لبناء المواقع؟",
          a: "لا. كل موقع يُصمَّم ويُكتب بالكود من الصفر — بلا قوالب جاهزة ولا صفحات مولّدة. قد أستخدم أدوات لتسريع البحث أو إصلاح الأخطاء، لكن التصميم والقرارات تبقى لي.",
        },
        {
          q: "ماذا يحدث بعد الإطلاق؟",
          a: "الموقع والنطاق والحسابات تبقى باسمك. أسلّمك بجولة قصيرة، وأشمل الدعم المذكور في فئتك، ويمكن أن أبقى متاحًا للتعديلات برسم شهري بسيط.",
        },
        {
          q: "كيف تتم المدفوعات؟",
          a: "دفعة 50% تحجز موعدك، والباقي يُستحق قبل الإطلاق. الدفع عبر Stripe أو تحويل بنكي، بالدولار الأمريكي.",
        },
      ],
    },
    contact: {
      kicker: "الخطوة التالية",
      title1: "أخبرني بما",
      titleEm: "تبنيه.",
      body: "أرسل اسم عملك، وما تفعله، وما تحتاجه. أقرأ كل رسالة بنفسي وأرد خلال يوم عمل واحد — بخطوات واضحة وصادقة، حتى لو لم أكن الشخص المناسب.",
      note: "تفضّل إنستغرام؟ راسلني هناك — أتابعه يوميًا.",
      subject: "استفسار عن مشروع",
      cafes: "تدير مقهى أو مطعمًا في دبي؟ اذهب إلى صفحة المقاهي",
    },
  },
} as const;

const heroShots = [
  {
    href: "/work/naar",
    image: "/work/naar/table.jpg",
    position: "center 55%",
  },
  {
    href: "/work/sila",
    image: "/work/sila/look-01.jpg",
    position: "center 28%",
  },
];

export default async function Home() {
  const locale = await getLocale();
  const t = copy[locale];

  return (
    <div className="al-page al-home">
      <section className="al-hero">
        <div className="al-wrap">
          <div className="al-hero-meta">
            <span>{t.hero.metaLeft}</span>
            <span>{t.hero.metaMid}</span>
            <span className="al-hero-status">
              <i aria-hidden="true" />
              {t.hero.metaRight}
            </span>
          </div>

          <div className="al-hero-grid">
            <div className="al-hero-copy">
              <span className="al-kicker">{t.hero.kicker}</span>
              <h1 className="al-hero-title">
                {t.hero.title1} <em>{t.hero.titleEm}</em>
              </h1>
              <p className="al-hero-sub">{t.hero.sub}</p>
              <div className="al-hero-actions">
                <a className="al-btn al-btn--ink" href="#work">
                  {t.hero.primary}
                  <ArrowDown />
                </a>
                <a className="al-btn al-btn--ghost" href="#contact">
                  {t.hero.secondary}
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="al-hero-visual">
              <Link
                href="/work/nahla-coffee"
                className="al-hero-main"
                aria-label={t.hero.shots[0]}
              >
                <Image
                  src="/work/nahla/hero.jpg"
                  alt={t.hero.shots[0]}
                  width={1600}
                  height={1067}
                  priority
                  sizes="(max-width: 900px) 92vw, 46vw"
                />
                <span className="al-hero-tag">{t.hero.shots[0]}</span>
              </Link>
              <div className="al-hero-thumbs">
                {heroShots.map((shot, index) => (
                  <Link
                    key={shot.href}
                    href={shot.href}
                    className="al-hero-thumb"
                    aria-label={t.hero.shots[index + 1]}
                  >
                    <Image
                      src={shot.image}
                      alt={t.hero.shots[index + 1]}
                      fill
                      sizes="(max-width: 900px) 44vw, 22vw"
                      style={{ objectPosition: shot.position }}
                    />
                    <span className="al-hero-tag">{t.hero.shots[index + 1]}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <ul className="al-facts">
            {t.hero.facts.map((fact) => (
              <li key={fact}>
                <CheckIcon />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="al-section al-work" id="work">
        <div className="al-wrap">
          <div className="al-section-head">
            <span className="al-kicker">{t.work.kicker}</span>
            <h2 className="al-h2">
              {t.work.title1} <em>{t.work.titleEm}</em>
            </h2>
            <p className="al-lead">{t.work.body}</p>
          </div>

          <div className="al-work-grid">
            {workProjects.map((project, index) => (
              <article
                key={project.slug}
                className={`al-work-card ${index === 0 ? "al-work-card--wide" : ""}`}
                data-reveal
              >
                <Link href={project.href} className="al-work-media">
                  <Image
                    src={project.image}
                    alt={project.name[locale]}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 900px) 92vw, 58vw"
                        : "(max-width: 900px) 92vw, 44vw"
                    }
                  />
                  <span className="al-work-open">
                    {t.work.open}
                    <ArrowUpRight />
                  </span>
                </Link>
                <div className="al-work-body">
                  <div className="al-work-top">
                    <span>{project.meta[locale]}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.name[locale]}</h3>
                  <p>{project.summary[locale]}</p>
                  <ul className="al-tags">
                    {project.tags[locale].map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link href={project.href} className="al-text-link">
                    {project.cta[locale]}
                    <ArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="al-work-foot">
            <span>{t.work.note}</span>
            <div>
              <span>{t.work.prompt}</span>
              <a href="#contact" className="al-text-link">
                {t.work.promptLink}
                <ArrowUpRight />
              </a>
            </div>
            <Link href="/work" className="al-text-link">
              {t.work.allLink}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="al-section al-industries">
        <div className="al-wrap">
          <div className="al-section-head al-section-head--split">
            <div>
              <span className="al-kicker">{t.industries.kicker}</span>
              <h2 className="al-h2">
                {t.industries.title1} <em>{t.industries.titleEm}</em>
              </h2>
            </div>
            <p className="al-lead">{t.industries.lead}</p>
          </div>

          <div className="al-industry-list">
            {t.industries.items.map((item, index) => (
              <article className="al-industry" key={item.title} data-reveal>
                <span className="al-industry-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <p className="al-industry-more">
            {t.industries.moreBefore}{" "}
            <a href="#contact" className="al-text-link">
              {t.industries.moreLink}
              <ArrowUpRight />
            </a>
          </p>
        </div>
      </section>

      <section className="al-section al-services" id="services">
        <div className="al-wrap">
          <div className="al-section-head al-section-head--split">
            <div>
              <span className="al-kicker">{t.services.kicker}</span>
              <h2 className="al-h2">
                {t.services.title1} <em>{t.services.titleEm}</em>
              </h2>
            </div>
            <p className="al-lead">{t.services.lead}</p>
          </div>

          <div className="al-services-grid">
            {t.services.items.map((item, index) => (
              <article className="al-service" key={item.title} data-reveal>
                <span className="al-service-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="al-section al-process" id="process">
        <div className="al-wrap">
          <div className="al-section-head al-section-head--split">
            <div>
              <span className="al-kicker al-kicker--light">
                {t.process.kicker}
              </span>
              <h2 className="al-h2 al-h2--light">
                {t.process.title1} <em>{t.process.titleEm}</em>
              </h2>
            </div>
            <p className="al-lead al-lead--light">{t.process.lead}</p>
          </div>

          <ol className="al-process-list">
            {t.process.steps.map((step, index) => (
              <li className="al-process-step" key={step.title} data-reveal>
                <span className="al-process-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="al-process-time">{step.time}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="al-section al-pricing-preview" id="pricing">
        <div className="al-wrap">
          <div className="al-section-head al-section-head--split">
            <div>
              <span className="al-kicker">{t.pricing.kicker}</span>
              <h2 className="al-h2">
                {t.pricing.title1} <em>{t.pricing.titleEm}</em>
              </h2>
            </div>
            <p className="al-lead">{t.pricing.lead}</p>
          </div>

          <div className="al-price-grid">
            {t.pricing.plans.map((plan) => (
              <article
                key={plan.name}
                className={`al-price-card ${plan.featured ? "is-featured" : ""}`}
                data-reveal
              >
                {plan.featured ? (
                  <span className="al-price-flag">{t.pricing.flag}</span>
                ) : null}
                <span className="al-price-label">{plan.label}</span>
                <h3>{plan.name}</h3>
                <div className="al-price-figure">
                  <strong>{plan.price}</strong>
                  <span>{plan.aed}</span>
                </div>
                <p className="al-price-desc">{plan.desc}</p>
                <ul className="al-price-list">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link className="al-text-link" href="/pricing">
                  {t.pricing.cardCta}
                  <ArrowUpRight />
                </Link>
              </article>
            ))}
          </div>

          <p className="al-price-note">{t.pricing.note}</p>
        </div>
      </section>

      <section className="al-section al-about-teaser">
        <div className="al-wrap al-about-grid">
          <div className="al-about-card" data-reveal>
            <span className="al-about-monogram" aria-hidden="true">
              AO
            </span>
            <strong className="al-about-name">{t.about.cardName}</strong>
            <span className="al-about-role">{t.about.cardRole}</span>
            <p>{t.about.cardNote}</p>
            <span className="al-about-langs">{t.about.cardLanguages}</span>
          </div>

          <div className="al-about-copy">
            <span className="al-kicker">{t.about.kicker}</span>
            <h2 className="al-h2">
              {t.about.title1} <em>{t.about.titleEm}</em>
            </h2>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <Link href="/about" className="al-text-link">
              {t.about.link}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="al-section al-faq" id="faq">
        <div className="al-wrap al-faq-grid">
          <div className="al-faq-head">
            <span className="al-kicker">{t.faq.kicker}</span>
            <h2 className="al-h2">
              {t.faq.title1} <em>{t.faq.titleEm}</em>
            </h2>
          </div>

          <div className="al-faq-list">
            {t.faq.items.map((item, index) => (
              <details className="al-faq-item" key={item.q} data-reveal>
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
              <Link href="/cafes" className="al-contact-link">
                {t.contact.cafes}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
