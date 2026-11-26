/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactButtons } from "@/components/contact-buttons";
import { Signature } from "@/components/signature";
import { TemplateExplorer } from "@/components/template-explorer";
import { ArrowRight, ArrowUpRight, SparkIcon } from "@/components/icons";
import { categories, getTemplate, templates } from "@/data/templates";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";

const copy = {
  en: {
    hero: {
      metaTop: "A living library of directions.",
      metaTopRight: "The AbdoLabs collection / 2026",
      eyebrow: "Animated websites, 3D & scroll systems for independent brands",
      metaRight: "See the direction first ↘",
      word1: "Websites",
      word2: "Move.",
      body: "Animated website directions, 3D and scroll systems you can preview before you commission. Open the real page, study the build, then ask for an original made for your brand.",
      primary: "Explore 19 directions",
      secondary: "Why AbdoLabs?",
      secondaryNote: "Explore the practice",
      stageLabel: "Live direction",
      open: "Explore website",
      strip: [
        { value: "19", label: "Directions" },
        { value: "14", label: "Live previews" },
        { value: "100%", label: "Design + code" },
      ],
      scroll: "Scroll through the motion",
      pause: "Pause motion",
      play: "Play motion",
      start: "Start here",
    },
    demand: {
      kicker: "The collection / 2026",
      title1: "Websites",
      title2: "on demand.",
      body: "A living library of directions for studios, brands and independent projects. Every entry is a real page, designed and coded in-house — open it, feel it, then commission your own.",
      button: "Browse the collection",
      meta: "19 directions · 14 live previews · display only",
      justAdded: "Just added",
      justMeta: "Music / 3D & interaction",
      justCta: "Open preview",
    },
    catalog: {
      kicker: "The collection / 01",
      title1: "Find your next",
      quote: "“what would yours feel like?”",
      body: "Browse every direction in the collection. Filter by category, open the real page, and study the motion before you decide.",
      keep: "Open the full index",
      shown: "shown",
      more: "more directions inside.",
    },
    waterfall: {
      labelLeft: "Ideas that keep moving.",
      labelRight: "Every direction. One collection. ↓",
      footLeft: "Let the field drift. Hover to hold it.",
      footRight: "Open the full collection",
    },
    why: {
      kicker: "Why AbdoLabs / 02",
      title1: "Don't build",
      title2: "blind.",
      body: "AI can generate a page. It cannot decide how the page should feel. Preview a finished direction first, then commission an original shaped around your brand.",
      cards: [
        {
          tag: "01 / Preview",
          title: "See the real page, not a screenshot.",
          body: "Every direction opens as a live build. Scroll it, feel the pacing, and judge the motion before a single dollar is committed.",
          meta: "14 live previews",
          href: "/templates",
          link: "Open the collection",
          theme: "ink",
        },
        {
          tag: "02 / Commission",
          title: "A version shaped around your brand.",
          body: "Start from a direction you love, then have it rebuilt with your story, your content and your own visual language.",
          meta: "Five fixed tiers",
          href: "/pricing",
          link: "See the starting points",
          theme: "lilac",
        },
        {
          tag: "03 / Sign",
          title: "Design and code in the same pair of hands.",
          body: "No hand-off between a designer and a developer. One practice carries the idea from the first layout to the final deploy.",
          meta: "Designed & built in-house",
          href: "/about",
          link: "Meet the practice",
          theme: "bone",
        },
      ],
    },
    statement: {
      kicker: "The point of view / 03",
      line1: "Design gets the look.",
      line2: "Motion gets the memory.",
      line3: "Make something people feel.",
      foot: ["Art direction", "Front-end", "Motion systems"],
      seal: "ABDOLABS · MOTION · DESIGN · CODE · ",
    },
    practice: {
      kicker: "The practice / 04",
      title1: "Design. Code.",
      title2: "Motion.",
      body: "One practice from the first layout to the final deploy. Design and engineering decisions are made together, not passed between teams.",
      link: "Read the studio notes",
      items: [
        {
          index: "01",
          title: "Art direction & interface",
          body: "Layout, typography, colour and a visual system shaped around the brand. Every page starts with a clear hierarchy and a point of view.",
        },
        {
          index: "02",
          title: "Front-end in code",
          body: "Semantic HTML, modern CSS, JavaScript and TypeScript with React and Next.js. Responsive, accessible and fast by default.",
        },
        {
          index: "03",
          title: "Motion with purpose",
          body: "Scroll systems, transitions and WebGL scenes built with native browser APIs, Lenis and Three.js — used to explain the page, not decorate it.",
        },
        {
          index: "04",
          title: "Bilingual EN / AR",
          body: "English and Arabic built together, with proper RTL layout, Arabic typography and a shared design system across both directions.",
        },
      ],
    },
    journal: {
      kicker: "From the journal / 05",
      title1: "Notes on",
      title2: "motion.",
      link: "Read the journal",
      read: "Read the note",
      items: [
        {
          href: "/journal#motion-is-a-material",
          index: "01",
          category: "Essay",
          title: "Motion is a material, not a garnish.",
          read: "6 min read",
          theme: "ink",
        },
        {
          href: "/journal#the-first-three-seconds",
          index: "02",
          category: "Craft",
          title: "The first three seconds decide the scroll.",
          read: "4 min read",
          theme: "bone",
        },
        {
          href: "/journal#preview-over-screenshots",
          index: "03",
          category: "Process note",
          title: "Why I show the real page, not a screenshot.",
          read: "3 min read",
          theme: "lilac",
        },
      ],
    },
    pricing: {
      kicker: "Pricing / 06",
      title1: "Your next",
      title2: "website.",
      body: "Five fixed starting points. Every project is designed, built and signed in-house, with the price agreed before work starts.",
      link: "See what each tier includes",
      plans: [
        {
          name: "Launch",
          price: "$400",
          note: "One page, one clear offer.",
          featured: false,
        },
        {
          name: "Studio",
          price: "$800",
          note: "Up to four pages, one system.",
          featured: false,
        },
        {
          name: "Orbit",
          price: "$1,200",
          note: "A single 3D landing page.",
          featured: false,
        },
        {
          name: "Motion",
          price: "$2,880",
          note: "Multi-page 3D and motion.",
          featured: true,
        },
        {
          name: "Signature",
          price: "$5,850",
          note: "The full flagship production.",
          featured: false,
        },
      ],
      start: "Start here",
      cta: "View plan",
    },
    faq: {
      kicker: "Questions / 07",
      title1: "Before you",
      title2: "build.",
      items: [
        {
          q: "Can I preview a direction before commissioning?",
          a: "Yes. Every live direction opens the real page, not a screenshot. Scroll it, test the motion and decide what fits your brand before we talk scope.",
        },
        {
          q: "Can a direction be adapted to my brand?",
          a: "That is the point. We start from the pacing, structure and interaction you liked, then rebuild the art direction, copy and components around your own identity.",
        },
        {
          q: "Do I get the source files?",
          a: "No source files or ZIPs are distributed. Every preview is display-only and signed original work. A commission is built fresh for your brand.",
        },
        {
          q: "How do Arabic and RTL work?",
          a: "Arabic is designed as a first-class direction, not a translation layer. Layout, type, navigation and motion are all checked in both English and Arabic.",
        },
      ],
    },
    cta: {
      kicker: "Have a big idea?",
      title1: "Let's make something",
      title2: "people feel.",
      button: "Start a project",
      note: "Replies by email, Telegram or Instagram.",
    },
  },
  ar: {
    hero: {
      metaTop: "مكتبة حيّة من الاتجاهات.",
      metaTopRight: "مجموعة عبدو لابز / 2026",
      eyebrow: "مواقع متحركة وثلاثية الأبعاد وأنظمة تمرير للعلامات المستقلة",
      metaRight: "شاهد الاتجاه أولًا ↘",
      word1: "مواقع",
      word2: "تنبض.",
      body: "اتجاهات مواقع متحركة وثلاثية الأبعاد وأنظمة تمرير يمكنك معاينتها قبل الطلب. افتح الصفحة الحقيقية، افهم طريقة البناء، ثم اطلب نسخة أصلية لعلامتك.",
      primary: "استكشف 19 اتجاهًا",
      secondary: "لماذا عبدو لابز؟",
      secondaryNote: "تعرّف على الممارسة",
      stageLabel: "اتجاه حي",
      open: "افتح الموقع",
      strip: [
        { value: "19", label: "اتجاهًا" },
        { value: "14", label: "معاينة حية" },
        { value: "100%", label: "تصميم + كود" },
      ],
      scroll: "مرّر عبر الحركة",
      pause: "إيقاف الحركة",
      play: "تشغيل الحركة",
      start: "ابدأ هنا",
    },
    demand: {
      kicker: "المجموعة / 2026",
      title1: "مواقع",
      title2: "عند الطلب.",
      body: "مكتبة حيّة من الاتجاهات للاستوديوهات والعلامات والمشاريع المستقلة. كل اتجاه صفحة حقيقية، مصممة ومكتوبة داخل الاستوديو — افتحها، اشعر بها، ثم اطلب نسختك.",
      button: "تصفّح المجموعة",
      meta: "19 اتجاهًا · 14 معاينة حية · للعرض فقط",
      justAdded: "أُضيف حديثًا",
      justMeta: "موسيقى / ثلاثي الأبعاد وتفاعل",
      justCta: "افتح المعاينة",
    },
    catalog: {
      kicker: "المجموعة / 01",
      title1: "اعثر على",
      quote: "«ما الإحساس الذي تريده؟»",
      body: "تصفّح كل اتجاه في المجموعة. صفِّ حسب الفئة، افتح الصفحة الحقيقية، وادرس الحركة قبل أن تقرر.",
      keep: "افتح الفهرس الكامل",
      shown: "معروض",
      more: "اتجاهات إضافية.",
    },
    waterfall: {
      labelLeft: "أفكار لا تتوقف عن الحركة.",
      labelRight: "كل الاتجاهات. مجموعة واحدة. ↓",
      footLeft: "دع المجال ينساب. مرّر ليستقر.",
      footRight: "افتح المجموعة كاملة",
    },
    why: {
      kicker: "لماذا عبدو لابز / 02",
      title1: "لا تبنِ",
      title2: "بلا رؤية.",
      body: "الذكاء الاصطناعي يستطيع توليد صفحة، لكنه لا يقرر كيف يجب أن تُشعَر الصفحة. عاين اتجاهًا مكتملًا أولًا، ثم اطلب نسخة أصلية حول علامتك.",
      cards: [
        {
          tag: "01 / عاين",
          title: "شاهد الصفحة الحقيقية، لا لقطة شاشة.",
          body: "كل اتجاه يُفتح كبناء حي. مرّر فيه، اشعر بالإيقاع، واحكم على الحركة قبل أي التزام مالي.",
          meta: "14 معاينة حية",
          href: "/templates",
          link: "افتح المجموعة",
          theme: "ink",
        },
        {
          tag: "02 / اطلب",
          title: "نسخة مصممة حول علامتك.",
          body: "ابدأ من اتجاه تحبه، ثم أعد بناءه بقصتك ومحتواك ولغتك البصرية الخاصة.",
          meta: "خمس فئات ثابتة",
          href: "/pricing",
          link: "شاهد نقاط البداية",
          theme: "lilac",
        },
        {
          tag: "03 / توقيع",
          title: "التصميم والكود في يدين اثنتين.",
          body: "لا تسليم بين مصمم ومطوّر. ممارسة واحدة تحمل الفكرة من أول تخطيط إلى النشر النهائي.",
          meta: "مصمم ومبني داخل الاستوديو",
          href: "/about",
          link: "تعرّف على الممارسة",
          theme: "bone",
        },
      ],
    },
    statement: {
      kicker: "وجهة النظر / 03",
      line1: "التصميم يلفت النظر.",
      line2: "والحركة تصنع الأثر.",
      line3: "اصنع شيئًا يشعر به الناس.",
      foot: ["إدارة فنية", "واجهة أمامية", "أنظمة حركة"],
      seal: "ABDOLABS · حركة · تصميم · كود · ",
    },
    practice: {
      kicker: "الممارسة / 04",
      title1: "تصميم. كود.",
      title2: "حركة.",
      body: "ممارسة واحدة من أول تخطيط إلى النشر النهائي. تُتخذ قرارات التصميم والهندسة معًا، لا تُنقل بين فرق منفصلة.",
      link: "اقرأ ملاحظات الاستوديو",
      items: [
        {
          index: "01",
          title: "الإدارة الفنية والواجهة",
          body: "تخطيط وطباعة وألوان ونظام بصري مصمم حول العلامة. كل صفحة تبدأ بتسلسل واضح ووجهة نظر.",
        },
        {
          index: "02",
          title: "الواجهة الأمامية بالكود",
          body: "HTML دلالي وCSS حديث وJavaScript وTypeScript مع React وNext.js. متجاوب وسريع ومتاح افتراضيًا.",
        },
        {
          index: "03",
          title: "حركة لها هدف",
          body: "أنظمة تمرير وانتقالات ومشاهد WebGL مبنية بواجهات المتصفح وLenis وThree.js — لتشرح الصفحة، لا لتزيينها.",
        },
        {
          index: "04",
          title: "ثنائي اللغة EN / AR",
          body: "الإنجليزية والعربية تُبنيان معًا، بتخطيط RTL صحيح وطباعة عربية ونظام تصميم مشترك بين الاتجاهين.",
        },
      ],
    },
    journal: {
      kicker: "من المدوّنة / 05",
      title1: "ملاحظات عن",
      title2: "الحركة.",
      link: "اقرأ المدوّنة",
      read: "اقرأ الملاحظة",
      items: [
        {
          href: "/journal#motion-is-a-material",
          index: "01",
          category: "مقال",
          title: "الحركة مادة، وليست زينة.",
          read: "قراءة 6 دقائق",
          theme: "ink",
        },
        {
          href: "/journal#the-first-three-seconds",
          index: "02",
          category: "حرفة",
          title: "الثواني الثلاث الأولى تحدد التمرير.",
          read: "قراءة 4 دقائق",
          theme: "bone",
        },
        {
          href: "/journal#preview-over-screenshots",
          index: "03",
          category: "ملاحظة عملية",
          title: "لماذا أعرض الصفحة الحقيقية لا لقطة شاشة.",
          read: "قراءة 3 دقائق",
          theme: "lilac",
        },
      ],
    },
    pricing: {
      kicker: "الأسعار / 06",
      title1: "موقعك",
      title2: "القادم.",
      body: "خمس نقاط بداية ثابتة. كل مشروع يُصمم ويُبنى ويُوقّع داخل الاستوديو، والسعر يُتفق عليه قبل بدء العمل.",
      link: "اعرف ما تشمله كل فئة",
      plans: [
        {
          name: "الإطلاق",
          price: "$400",
          note: "صفحة واحدة وعرض واضح.",
          featured: false,
        },
        {
          name: "الاستوديو",
          price: "$800",
          note: "حتى أربع صفحات ونظام واحد.",
          featured: false,
        },
        {
          name: "المدار",
          price: "$1,200",
          note: "صفحة هبوط ثلاثية الأبعاد.",
          featured: false,
        },
        {
          name: "الحركة",
          price: "$2,880",
          note: "ثلاثي الأبعاد وحركة لصفحات متعددة.",
          featured: true,
        },
        {
          name: "التوقيع",
          price: "$5,850",
          note: "الإنتاج الرائد الكامل.",
          featured: false,
        },
      ],
      start: "ابدأ هنا",
      cta: "اعرض الفئة",
    },
    faq: {
      kicker: "أسئلة / 07",
      title1: "قبل أن",
      title2: "تبني.",
      items: [
        {
          q: "هل يمكنني معاينة اتجاه قبل الطلب؟",
          a: "نعم. كل اتجاه حي يفتح الصفحة الحقيقية لا لقطة شاشة. مرّر فيها، اختبر الحركة، وقرر ما يناسب علامتك قبل أن نتحدث عن النطاق.",
        },
        {
          q: "هل يمكن تكييف اتجاه لعلامتي؟",
          a: "هذا هو الهدف. نبدأ من الإيقاع والبنية والتفاعل الذي أحببته، ثم نعيد بناء الإدارة الفنية والنصوص والمكوّنات حول هويتك.",
        },
        {
          q: "هل أحصل على ملفات المصدر؟",
          a: "لا تُوزَّع ملفات المصدر ولا ملفات ZIP. كل معاينة للعرض فقط، والطلب يُبنى من جديد لعلامتك كعمل أصلي موقّع.",
        },
        {
          q: "كيف تعمل العربية واتجاه RTL؟",
          a: "العربية اتجاه كامل لا طبقة ترجمة. التخطيط والطباعة والتنقل والحركة تُفحص بالإنجليزية والعربية معًا.",
        },
      ],
    },
    cta: {
      kicker: "لديك فكرة كبيرة؟",
      title1: "لنصنع شيئًا",
      title2: "يشعر به الناس.",
      button: "ابدأ مشروعًا",
      note: "أرد عبر البريد أو تلغرام أو إنستغرام.",
    },
  },
} as const;

const waveText = {
  en: "REACT ✦ NEXT.JS ✦ THREE.JS ✦ TYPESCRIPT ✦ MOTION ✦ RTL ✦ ART DIRECTION ✦ FRONT-END ✦ REACT ✦ NEXT.JS ✦ THREE.JS ✦ TYPESCRIPT ✦ MOTION ✦ RTL ✦ ART DIRECTION ✦ FRONT-END ✦ ",
  ar: "REACT ✦ NEXT.JS ✦ THREE.JS ✦ TYPESCRIPT ✦ حركة ✦ RTL ✦ إدارة فنية ✦ واجهات أمامية ✦ REACT ✦ NEXT.JS ✦ THREE.JS ✦ TYPESCRIPT ✦ حركة ✦ RTL ✦ إدارة فنية ✦ واجهات أمامية ✦ ",
} as const;

const headlineCards = ["signal", "solace", "monolith"];
const stageSlugs = ["parallax", "signal", "solace"];
const waterfallSlugs = [
  "mirage",
  "solace",
  "archer",
  "rune",
  "nocturne",
  "signal",
  "monolith",
  "parallax",
  "frame",
];

function browserName(title: string) {
  return title.toLowerCase().replace(/\s+/g, "-");
}

export default async function Home() {
  const locale = await getLocale();
  const text = copy[locale];
  const ui = getUi(locale);
  const justAdded = getTemplate("signal");
  const stack = stageSlugs
    .map((slug) => getTemplate(slug))
    .filter((template) => template !== undefined);
  const waterfall = waterfallSlugs
    .map((slug) => getTemplate(slug))
    .filter((template) => template !== undefined);
  const liveCount = templates.filter(
    (template) => template.status === "free" || template.status === "studio",
  ).length;
  const categoryCounts = categories.map((category) => ({
    category,
    count: templates.filter((template) => template.category === category)
      .length,
  }));

  return (
    <>
      <section className="sh-hero">
        <div className="sh-container">
          <div className="sh-hero-meta">
            <span>
              <i />
              {text.hero.metaTop}
            </span>
            <span>{text.hero.metaTopRight}</span>
          </div>
          <div className="sh-hero-meta sh-hero-meta--dim">
            <span>{text.hero.eyebrow}</span>
            <span>{text.hero.metaRight}</span>
          </div>

          <h1 className="sh-hero-title">
            <span className="sh-hero-word">{text.hero.word1}</span>
            <span className="sh-hero-mini" aria-hidden="true">
              {headlineCards.map((slug, index) => {
                const template = getTemplate(slug);
                if (!template) return null;
                return (
                  <span
                    className={`sh-hero-mini-card sh-hero-mini-card--${index + 1}`}
                    key={slug}
                  >
                    <Image
                      src={template.cover}
                      alt=""
                      fill
                      sizes="12vw"
                      priority
                    />
                  </span>
                );
              })}
            </span>
            <span className="sh-hero-word">{text.hero.word2}</span>
          </h1>

          <div className="sh-hero-subrow">
            <div className="sh-hero-copy">
              <p>{text.hero.body}</p>
              <span className="sh-start-badge start-badge">
                <i />
                {text.hero.start}
              </span>
            </div>

            <div className="sh-hero-actions">
              <Link className="sh-pill sh-pill--lilac" href="/templates">
                {text.hero.primary}
                <ArrowUpRight />
              </Link>
              <Link className="sh-pill sh-pill--outline" href="/about">
                <span className="sh-pill-icon">
                  <ArrowUpRight />
                </span>
                <span>
                  {text.hero.secondary}
                  <small>{text.hero.secondaryNote}</small>
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="sh-hero-stage">
          <div className="sh-container">
            <div className="sh-stage">
              {stack.map((template, index) => (
                <Link
                  key={template.slug}
                  href={`/templates/${template.slug}`}
                  className={`sh-stage-card sh-stage-card--${index + 1}`}
                  aria-label={`${template.title} — ${ui.categories[template.category] ?? template.category}`}
                >
                  <div className="sh-browser">
                    <div className="sh-browser-bar">
                      <span className="sh-browser-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span>
                        {browserName(template.title)} /{" "}
                        {locale === "ar" ? "اتجاه" : "concept"}
                      </span>
                      <span className="sh-browser-live">
                        <i />
                        {text.hero.stageLabel}
                      </span>
                    </div>
                    <div className="sh-browser-media">
                      <Image
                        src={template.cover}
                        alt=""
                        fill
                        sizes="(max-width: 800px) 80vw, 40vw"
                        priority
                        unoptimized={template.cover.endsWith(".svg")}
                      />
                    </div>
                    <div className="sh-browser-foot">
                      <div>
                        <strong>{template.title}</strong>
                        <span>
                          {ui.categories[template.category] ??
                            template.category}
                        </span>
                      </div>
                      <span className="sh-browser-open">
                        {text.hero.open}
                        <ArrowUpRight />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="sh-container">
          <div className="sh-hero-strip">
            <div className="sh-hero-stats">
              {text.hero.strip.map((stat) => (
                <div className="sh-hero-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="sh-hero-feel">
              <span className="sh-hero-scroll">
                {text.hero.scroll}
                <i>↓</i>
              </span>
              <button
                type="button"
                className="sh-hero-pause"
                data-motion-toggle
                data-pause-label={text.hero.pause}
                data-play-label={text.hero.play}
                aria-pressed="false"
              >
                <span className="sh-pause-mark" aria-hidden="true">
                  <i />
                  <i />
                </span>
                <span data-motion-label>{text.hero.pause}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="sh-wave" aria-hidden="true">
        <svg viewBox="0 0 2880 240" preserveAspectRatio="none">
          <defs>
            <path
              id="sh-wave-path"
              d="M0 130 Q 240 10 480 130 T 960 130 T 1440 130 T 1920 130 T 2400 130 T 2880 130"
              fill="none"
            />
          </defs>
          <g className="sh-wave-track">
            <use href="#sh-wave-path" className="sh-wave-band" />
            <text className="sh-wave-text">
              <textPath href="#sh-wave-path" startOffset="0">
                {waveText[locale]}
              </textPath>
            </text>
            <g transform="translate(2880 0)">
              <use href="#sh-wave-path" className="sh-wave-band" />
              <text className="sh-wave-text">
                <textPath href="#sh-wave-path" startOffset="0">
                  {waveText[locale]}
                </textPath>
              </text>
            </g>
          </g>
        </svg>
      </div>

      <section className="sh-catalog" id="work">
        <div className="sh-container">
          <div className="sh-catalog-head" data-reveal>
            <div>
              <span className="sh-kicker">{text.catalog.kicker}</span>
              <h2>
                {text.catalog.title1}
                <br />
                <em>{text.catalog.quote}</em>
              </h2>
            </div>
            <p>{text.catalog.body}</p>
          </div>
        </div>

        <section className="sh-band sh-band--paper" id="collection">
          <div className="sh-container">
            <div className="sh-demand" data-reveal>
              <div className="sh-demand-top">
                <span className="sh-kicker sh-kicker--ink">
                  {text.demand.kicker}
                </span>
                <p>{text.demand.body}</p>
              </div>

              <h2 className="sh-demand-title">
                {text.demand.title1}
                <br />
                <span>{text.demand.title2}</span>
              </h2>

              <div className="sh-demand-foot">
                <Link className="sh-pill sh-pill--ink" href="/templates">
                  {text.demand.button}
                  <ArrowUpRight />
                </Link>
                <span className="sh-demand-meta">{text.demand.meta}</span>
              </div>

              <div className="sh-demand-tags">
                {categoryCounts.map(({ category, count }) => (
                  <Link
                    key={category}
                    href={`/templates?category=${encodeURIComponent(category)}`}
                  >
                    {ui.categories[category] ?? category}
                    <span>{count}</span>
                  </Link>
                ))}
              </div>

              {justAdded ? (
                <Link
                  className="sh-justadded"
                  href={`/templates/${justAdded.slug}`}
                >
                  <span className="sh-justadded-label">
                    <i />
                    {text.demand.justAdded}
                  </span>
                  <span className="sh-justadded-media">
                    <Image src={justAdded.cover} alt="" fill sizes="220px" />
                  </span>
                  <span className="sh-justadded-name">{justAdded.title}</span>
                  <span className="sh-justadded-meta">
                    {text.demand.justMeta}
                  </span>
                  <span className="sh-justadded-cta">
                    {text.demand.justCta}
                    <ArrowUpRight />
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
        </section>

        <div className="sh-container">
          <div className="sh-catalog-panel">
            <TemplateExplorer limit={9} />
          </div>

          <div className="sh-catalog-more">
            <Link className="sh-keep" href="/templates">
              <span>{text.catalog.keep}</span>
              <strong>+{Math.max(templates.length - 9, 0)}</strong>
            </Link>
            <span>
              {Math.min(9, templates.length)} {text.catalog.shown} ·{" "}
              {Math.max(templates.length - 9, 0)} {text.catalog.more}
            </span>
          </div>
        </div>
      </section>

      <section className="sh-waterfall" aria-label={text.waterfall.labelLeft}>
        <div className="sh-container sh-waterfall-head">
          <span>{text.waterfall.labelLeft}</span>
          <span>{text.waterfall.labelRight}</span>
        </div>

        <div className="sh-waterfall-field">
          <div className="sh-waterfall-col sh-waterfall-col--1">
            {waterfall.slice(0, 3).map((template) => (
              <Link
                key={template.slug}
                href={`/templates/${template.slug}`}
                className="sh-waterfall-card"
              >
                <div className="sh-waterfall-chrome">
                  <span className="sh-browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    {browserName(template.title)} /{" "}
                    {locale === "ar" ? "اتجاه" : "concept"}
                  </span>
                  <ArrowUpRight />
                </div>
                <div className="sh-waterfall-media">
                  <Image
                    src={template.cover}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 55vw, 24vw"
                  />
                </div>
                <div className="sh-waterfall-meta">
                  <strong>{template.title}</strong>
                  <span>
                    {ui.categories[template.category] ?? template.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="sh-waterfall-col sh-waterfall-col--2">
            {waterfall.slice(3, 6).map((template) => (
              <Link
                key={template.slug}
                href={`/templates/${template.slug}`}
                className="sh-waterfall-card"
              >
                <div className="sh-waterfall-chrome">
                  <span className="sh-browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    {browserName(template.title)} /{" "}
                    {locale === "ar" ? "اتجاه" : "concept"}
                  </span>
                  <ArrowUpRight />
                </div>
                <div className="sh-waterfall-media">
                  <Image
                    src={template.cover}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 55vw, 24vw"
                  />
                </div>
                <div className="sh-waterfall-meta">
                  <strong>{template.title}</strong>
                  <span>
                    {ui.categories[template.category] ?? template.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="sh-waterfall-col sh-waterfall-col--3">
            {waterfall.slice(6, 9).map((template) => (
              <Link
                key={template.slug}
                href={`/templates/${template.slug}`}
                className="sh-waterfall-card"
              >
                <div className="sh-waterfall-chrome">
                  <span className="sh-browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    {browserName(template.title)} /{" "}
                    {locale === "ar" ? "اتجاه" : "concept"}
                  </span>
                  <ArrowUpRight />
                </div>
                <div className="sh-waterfall-media">
                  <Image
                    src={template.cover}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 55vw, 24vw"
                  />
                </div>
                <div className="sh-waterfall-meta">
                  <strong>{template.title}</strong>
                  <span>
                    {ui.categories[template.category] ?? template.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="sh-container sh-waterfall-foot">
          <span>{text.waterfall.footLeft}</span>
          <Link href="/templates">
            {text.waterfall.footRight}
            <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="sh-why">
        <div className="sh-container">
          <div className="sh-why-head" data-reveal>
            <div>
              <span className="sh-kicker sh-kicker--ink">
                {text.why.kicker}
              </span>
              <h2>
                {text.why.title1} <em>{text.why.title2}</em>
              </h2>
            </div>
            <p>{text.why.body}</p>
          </div>

          <div className="sh-why-cards">
            {text.why.cards.map((card, index) => (
              <article
                key={card.tag}
                className={`sh-why-card sh-why-card--${card.theme}`}
                data-reveal
                style={{ "--delay": `${index * 0.07}s` } as CSSProperties}
              >
                <span className="sh-why-tag">{card.tag}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <div className="sh-why-foot">
                  <span>{card.meta}</span>
                  <Link href={card.href}>
                    {card.link}
                    <ArrowUpRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="sh-band sh-band--lilac sh-statement"
        id="point-of-view"
      >
        <div className="sh-container">
          <div className="sh-statement-top">
            <span className="sh-kicker sh-kicker--ink">
              {text.statement.kicker}
            </span>
            <span className="sh-statement-seal" aria-hidden="true">
              <SparkIcon />
            </span>
          </div>
          <h2 className="sh-statement-title" data-reveal>
            {text.statement.line1}
            <br />
            {text.statement.line2}
            <br />
            <em>{text.statement.line3}</em>
          </h2>
          <div className="sh-statement-foot">
            {text.statement.foot.map((item) => (
              <span key={item}>{item}</span>
            ))}
            <Signature compact />
          </div>
        </div>
      </section>

      <section className="sh-practice" id="practice">
        <div className="sh-container">
          <div className="sh-practice-head" data-reveal>
            <div>
              <span className="sh-kicker">{text.practice.kicker}</span>
              <h2>
                {text.practice.title1}
                <br />
                <em>{text.practice.title2}</em>
              </h2>
            </div>
            <div className="sh-practice-intro">
              <p>{text.practice.body}</p>
              <Link className="sh-arrow-link" href="/about">
                {text.practice.link}
                <ArrowUpRight />
              </Link>
            </div>
          </div>

          <div className="sh-accordion">
            {text.practice.items.map((item) => (
              <details className="sh-acc" key={item.index} data-reveal>
                <summary>
                  <span className="sh-acc-index">{item.index}</span>
                  <span className="sh-acc-title">{item.title}</span>
                  <span className="sh-acc-plus" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>
                <div className="sh-acc-body">
                  <p>{item.body}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-journal">
        <div className="sh-container">
          <div className="sh-journal-head" data-reveal>
            <div>
              <span className="sh-kicker">{text.journal.kicker}</span>
              <h2>
                {text.journal.title1} <em>{text.journal.title2}</em>
              </h2>
            </div>
            <Link className="sh-arrow-link" href="/journal">
              {text.journal.link}
              <ArrowUpRight />
            </Link>
          </div>

          <div className="sh-journal-grid">
            {text.journal.items.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`sh-journal-card sh-journal-card--${item.theme}`}
                data-reveal
                style={{ "--delay": `${index * 0.07}s` } as CSSProperties}
              >
                <div className="sh-journal-top">
                  <span>
                    {item.index} / {item.category}
                  </span>
                  <span className="sh-journal-icon">✳</span>
                </div>
                <h3>{item.title}</h3>
                <div className="sh-journal-foot">
                  <span>{item.read}</span>
                  <span>
                    {text.journal.read}
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-pricing-band" id="pricing">
        <div className="sh-container">
          <div className="sh-pricing-head" data-reveal>
            <div>
              <span className="sh-kicker sh-kicker--ink">
                {text.pricing.kicker}
              </span>
              <h2>
                {text.pricing.title1} <em>{text.pricing.title2}</em>
              </h2>
            </div>
            <div>
              <p>{text.pricing.body}</p>
              <Link
                className="sh-arrow-link sh-arrow-link--ink"
                href="/pricing"
              >
                {text.pricing.link}
                <ArrowUpRight />
              </Link>
            </div>
          </div>

          <div className="sh-plan-row">
            {text.pricing.plans.map((plan, index) => (
              <article
                key={plan.name}
                className={`sh-plan ${plan.featured ? "is-featured" : ""}`}
                data-reveal
                style={{ "--delay": `${index * 0.05}s` } as CSSProperties}
              >
                <div className="sh-plan-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {plan.featured ? (
                    <span className="sh-plan-flag">{text.pricing.start}</span>
                  ) : null}
                </div>
                <h3>{plan.name}</h3>
                <strong>{plan.price}</strong>
                <p>{plan.note}</p>
                <Link href="/pricing">
                  {text.pricing.cta}
                  <ArrowUpRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-faq">
        <div className="sh-container">
          <div className="sh-faq-head" data-reveal>
            <span className="sh-kicker">{text.faq.kicker}</span>
            <h2>
              {text.faq.title1} <em>{text.faq.title2}</em>
            </h2>
          </div>
          <div className="sh-faq-list">
            {text.faq.items.map((item, index) => (
              <details className="sh-faq-item" key={item.q} data-reveal>
                <summary>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.q}</h3>
                  <span className="sh-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-cta">
        <div className="sh-container">
          <div className="sh-cta-panel" data-reveal>
            <div className="sh-cta-top">
              <span className="sh-kicker sh-kicker--ink">
                {text.cta.kicker}
              </span>
              <span className="sh-cta-orb" aria-hidden="true">
                <i />
              </span>
            </div>
            <h2>
              {text.cta.title1}
              <br />
              <em>{text.cta.title2}</em>
            </h2>
            <div className="sh-cta-foot">
              <Link className="sh-pill sh-pill--ink" href="/pricing">
                {text.cta.button}
                <ArrowUpRight />
              </Link>
              <ContactButtons small />
              <span>{text.cta.note}</span>
            </div>
          </div>
        </div>
      </section>

      <p className="sh-display-note">
        {locale === "ar"
          ? `${liveCount} معاينة حية · كل اتجاه مصمم ومكتوب وموقّع داخل الاستوديو.`
          : `${liveCount} live previews · every direction designed, coded and signed in-house.`}
      </p>
    </>
  );
}
