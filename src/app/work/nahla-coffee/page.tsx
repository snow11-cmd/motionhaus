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
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "نهلة كوفي — نموذج موقع مقهى"
        : "Nahla Coffee — café website concept",
    description:
      locale === "ar"
        ? "نموذج موقع مقهى من تصميم وتطوير عبدو عثماني: منيو، حكاية، ساعات عمل وزيارة — بالعربية والإنجليزية."
        : "A café website concept by Abdo Osmani: menu, story, hours and visit info — designed and coded from scratch in English and Arabic.",
  };
}

const copy = {
  en: {
    barLabel: "Concept demo",
    barText:
      "Nahla Coffee is a fictional café. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["Menu", "Our story", "Visit"],
    navCta: "Find us",
    hero: {
      kicker: "Specialty coffee · Al Wasl, Dubai",
      title1: "Slow mornings.",
      titleEm: "Serious coffee.",
      sub: "A neighbourhood café for long breakfasts, single-origin pour-overs and the kind of flat white that makes you sit down for one more.",
      primary: "View the menu",
      secondary: "Visit us",
      info: ["Open daily · 7:00 – 23:00", "Al Wasl Road, Jumeirah 1"],
      badgeTitle: "Flat white",
      badgeText: "House blend · AED 20",
      alt: "Warm café interior with wooden tables and soft morning light",
    },
    strip: [
      "Single origin",
      "House baked",
      "All-day breakfast",
      "Roasted in Dubai",
    ],
    story: {
      kicker: "Our story",
      title1: "A small café",
      titleEm: "with a long morning.",
      p1: "Nahla started with one espresso machine, a second-hand oven and a simple idea: a café should feel like the best corner of your own home — only with better coffee and someone else doing the dishes.",
      p2: "We roast in small batches with a partner roastery in Al Quoz, bake every morning before we open, and keep the menu short on purpose. Everything on it is something we actually want to eat.",
      facts: [
        { strong: "12 seats", span: "Inside and on the terrace" },
        { strong: "Al Quoz", span: "Roasted in Dubai" },
        { strong: "7 days", span: "Open every morning" },
      ],
      signature: "Nahla",
      sigNote: "Founder & head barista — concept",
      alt: "Barista pouring a flat white at the counter",
    },
    menu: {
      kicker: "The menu",
      title1: "Order at the counter.",
      titleEm: "Stay for the second cup.",
      note: "Concept menu · prices in AED · seasonal items change monthly",
      groups: [
        {
          name: "Coffee",
          items: [
            { name: "Espresso", desc: "House blend, double shot", price: "14" },
            { name: "Cortado", desc: "Equal parts espresso and milk", price: "16" },
            { name: "Flat white", desc: "Whole or oat milk", price: "20" },
            {
              name: "Pistachio latte",
              desc: "House pistachio paste, double shot",
              price: "28",
            },
            { name: "V60 filter", desc: "Ask for today's single origin", price: "26" },
            {
              name: "Iced Spanish latte",
              desc: "Condensed milk, double shot, over ice",
              price: "26",
            },
          ],
        },
        {
          name: "Breakfast",
          items: [
            {
              name: "Shakshuka",
              desc: "Slow-cooked tomato, labneh, sourdough",
              price: "42",
            },
            {
              name: "Eggs on sourdough",
              desc: "Soft eggs, chilli butter, herbs",
              price: "36",
            },
            {
              name: "Halloumi honey toast",
              desc: "Grilled halloumi, honey, sesame",
              price: "38",
            },
            {
              name: "Granola & labneh",
              desc: "House granola, seasonal fruit",
              price: "32",
            },
          ],
        },
        {
          name: "Bakery",
          items: [
            { name: "Butter croissant", desc: "Baked at 6am", price: "14" },
            {
              name: "Pistachio croissant",
              desc: "Twice-baked, orange blossom glaze",
              price: "22",
            },
            {
              name: "Date & tahini cookie",
              desc: "Chewy, salted, warm from the oven",
              price: "12",
            },
            {
              name: "Basbousa slice",
              desc: "Semolina, citrus syrup, pistachio",
              price: "18",
            },
          ],
        },
      ],
    },
    gallery: [
      "Cup of coffee on a wooden table",
      "Fresh croissant on a plate",
      "Breakfast spread with coffee",
      "Filter coffee being poured",
    ],
    visit: {
      kicker: "Visit",
      title1: "Find us on",
      titleEm: "Al Wasl Road.",
      p1: "We're a short walk from the Al Wasl Road shops, with a small terrace out front and street parking on the side streets behind us.",
      addressLabel: "Address",
      address: "Al Wasl Road, Jumeirah 1, Dubai",
      hoursLabel: "Opening hours",
      hours: [
        { day: "Monday – Thursday", time: "7:00 – 23:00" },
        { day: "Friday", time: "7:00 – 00:00" },
        { day: "Saturday – Sunday", time: "7:00 – 00:00" },
      ],
      noteLabel: "Good to know",
      note: "Laptops welcome on weekdays. Groups of six or more, come before 10am. This is a concept page — the address is illustrative.",
      alt: "Coffee beans and a cup on a warm wooden counter",
    },
    contact: {
      kicker: "Concept demo — Nahla Coffee",
      title1: "Want a website",
      titleEm: "that feels like this?",
      body: "I design and build bilingual café websites like this one from scratch — menu, hours, location and WhatsApp in one calm place. Tell me about your café and I'll send a clear plan and price.",
      subject: "Café website — I liked the Nahla Coffee demo",
      note: "Concept demo by AbdoLabs — Nahla Coffee is not a real business.",
      back: "See all work",
      cafes: "Running a café in Dubai? See the café page",
    },
  },
  ar: {
    barLabel: "نموذج تصميم",
    barText:
      "نهلة كوفي علامة افتراضية. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["المنيو", "الحكاية", "زيارتنا"],
    navCta: "موقعنا",
    hero: {
      kicker: "قهوة مختصة · شارع الوصل، دبي",
      title1: "صباحات هادئة.",
      titleEm: "وقهوة بجدّية.",
      sub: "مقهى حيّ لفطور طويل وقهوة مقطرة من أصل واحد، وفلات وايت يجعلك تجلس من أجل فنجان آخر.",
      primary: "شاهد المنيو",
      secondary: "زُرنا",
      info: ["يوميًا · ٧:٠٠ – ٢٣:٠٠", "شارع الوصل، جميرا ١"],
      badgeTitle: "فلات وايت",
      badgeText: "خلطة البيت · ٢٠ درهم",
      alt: "داخل مقهى دافئ بطاولات خشبية وضوء صباحي",
    },
    strip: [
      "أصل واحد",
      "مخبوز بالبيت",
      "فطور طوال اليوم",
      "محمّص في دبي",
    ],
    story: {
      kicker: "حكايتنا",
      title1: "مقهى صغير",
      titleEm: "بصباح طويل.",
      p1: "بدأت نهلة بآلة إسبريسو واحدة وفرن مستعمل وفكرة بسيطة: المقهى يجب أن يشبه أفضل زاوية في بيتك — لكن بقهوة أفضل وشخص آخر يغسل الصحون.",
      p2: "نحمّص بكميات صغيرة مع محمصة شريكة في القوز، ونخبز كل صباح قبل أن نفتح، ونبقي المنيو قصيرًا عن قصد. كل ما فيه شيء نرغب فعلًا في تناوله.",
      facts: [
        { strong: "١٢ مقعدًا", span: "في الداخل وعلى التراس" },
        { strong: "القوز", span: "محمّص في دبي" },
        { strong: "٧ أيام", span: "نفتح كل صباح" },
      ],
      signature: "نهلة",
      sigNote: "المؤسسة وكبيرة الباريستا — نموذج",
      alt: "باريستا يصبّ فلات وايت على البار",
    },
    menu: {
      kicker: "المنيو",
      title1: "اطلب من البار.",
      titleEm: "وابقَ للفنجان الثاني.",
      note: "منيو نموذج · الأسعار بالدرهم · التغييرات الموسمية تتجدد شهريًا",
      groups: [
        {
          name: "القهوة",
          items: [
            { name: "إسبريسو", desc: "خلطة البيت، جرعة مزدوجة", price: "١٤" },
            { name: "كورتادو", desc: "إسبريسو وحليب بالتساوي", price: "١٦" },
            { name: "فلات وايت", desc: "حليب كامل أو شوفان", price: "٢٠" },
            {
              name: "لاتيه الفستق",
              desc: "معجون فستق بيتي، جرعة مزدوجة",
              price: "٢٨",
            },
            { name: "فلتر V60", desc: "اسأل عن أصل اليوم", price: "٢٦" },
            {
              name: "سبانيش لاتيه مثلج",
              desc: "حليب مكثف، جرعة مزدوجة، ثلج",
              price: "٢٦",
            },
          ],
        },
        {
          name: "الفطور",
          items: [
            {
              name: "شكشوكة",
              desc: "طماطم مطهوة ببطء، لبنة، خبز حامض",
              price: "٤٢",
            },
            {
              name: "بيض على خبز حامض",
              desc: "بيض طري، زبدة بالفلفل، أعشاب",
              price: "٣٦",
            },
            {
              name: "توست حلوم مشوي بالعسل",
              desc: "حلوم مشوي، عسل، سمسم",
              price: "٣٨",
            },
            {
              name: "غرانولا مع لبنة",
              desc: "غرانولا بيتية، فواكه موسمية",
              price: "٣٢",
            },
          ],
        },
        {
          name: "المخبوزات",
          items: [
            { name: "كرواسان بالزبدة", desc: "يُخبز الساعة ٦ صباحًا", price: "١٤" },
            {
              name: "كرواسان الفستق",
              desc: "مخبوز مرتين، بطلاء ماء الزهر",
              price: "٢٢",
            },
            {
              name: "كوكيز التمر والطحينة",
              desc: "طري، بملح خفيف، ساخن من الفرن",
              price: "١٢",
            },
            {
              name: "قطعة بسبوسة",
              desc: "سمولينا، شراب حمضيات، فستق",
              price: "١٨",
            },
          ],
        },
      ],
    },
    gallery: [
      "فنجان قهوة على طاولة خشبية",
      "كرواسان طازج في طبق",
      "فطور مع قهوة",
      "قهوة مقطرة تُصبّ",
    ],
    visit: {
      kicker: "الزيارة",
      title1: "تجدنا على",
      titleEm: "شارع الوصل.",
      p1: "نحن على بُعد خطوات من متاجر شارع الوصل، مع تراس صغير في الأمام ومواقف في الشوارع الجانبية خلفنا.",
      addressLabel: "العنوان",
      address: "شارع الوصل، جميرا ١، دبي",
      hoursLabel: "ساعات العمل",
      hours: [
        { day: "الاثنين – الخميس", time: "٧:٠٠ – ٢٣:٠٠" },
        { day: "الجمعة", time: "٧:٠٠ – ٠٠:٠٠" },
        { day: "السبت – الأحد", time: "٧:٠٠ – ٠٠:٠٠" },
      ],
      noteLabel: "معلومات مفيدة",
      note: "اللابتوبات مرحّب بها أيام الأسبوع. المجموعات من ستة أشخاص فأكثر، تعالوا قبل العاشرة صباحًا. هذه صفحة نموذج — العنوان للتوضيح فقط.",
      alt: "حبوب قهوة وفنجان على بار خشبي دافئ",
    },
    contact: {
      kicker: "نموذج تصميم — نهلة كوفي",
      title1: "تريد موقعًا",
      titleEm: "بهذا الإحساس؟",
      body: "أصمّم وأبني مواقع مقاهي ثنائية اللغة مثل هذا من الصفر — المنيو وساعات العمل والموقع والواتساب في مكان واحد هادئ. أخبرني عن مقهاك وأرسل لك خطة وسعرًا واضحين.",
      subject: "موقع مقهى — أعجبني نموذج نهلة كوفي",
      note: "نموذج من AbdoLabs — نهلة كوفي ليست علامة حقيقية.",
      back: "شاهد كل الأعمال",
      cafes: "تدير مقهى في دبي؟ شاهد صفحة المقاهي",
    },
  },
} as const;

export default async function NahlaCoffeeDemo() {
  const locale = await getLocale();
  const t = copy[locale];
  const navHrefs = ["#menu", "#story", "#visit"];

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

      <div className="dm dm-nahla">
        <div className="dm-wrap">
          <nav className="dm-nav" aria-label="Nahla Coffee concept">
            <Link href="/work/nahla-coffee" className="dm-logo">
              Nahla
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
                <a className="dm-btn" href="#menu">
                  {t.hero.primary}
                  <ArrowRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="#visit">
                  {t.hero.secondary}
                  <ArrowUpRight />
                </a>
              </div>
              <div className="dm-info-line">
                {t.hero.info.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="dm-media dm-media--portrait dm-hero-visual">
              <Image
                src="/work/nahla/hero.jpg"
                alt={t.hero.alt}
                fill
                priority
                sizes="(max-width: 900px) 92vw, 44vw"
              />
              <span className="dm-badge">
                <strong>{t.hero.badgeTitle}</strong>
                <span>{t.hero.badgeText}</span>
              </span>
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

        <section className="dm-section" id="story">
          <div className="dm-wrap dm-two">
            <div className="dm-media dm-media--wide">
              <Image
                src="/work/nahla/counter.jpg"
                alt={t.story.alt}
                fill
                sizes="(max-width: 900px) 92vw, 46vw"
              />
            </div>
            <div className="dm-copy">
              <span className="dm-kicker">{t.story.kicker}</span>
              <h2 className="dm-sec-title">
                {t.story.title1} <em>{t.story.titleEm}</em>
              </h2>
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
              <ul className="dm-facts">
                {t.story.facts.map((fact) => (
                  <li key={fact.strong}>
                    <strong>{fact.strong}</strong>
                    <span>{fact.span}</span>
                  </li>
                ))}
              </ul>
              <p className="dm-signature">
                {t.story.signature}
                <span>{t.story.sigNote}</span>
              </p>
            </div>
          </div>
        </section>

        <section className="dm-section dm-section--line" id="menu">
          <div className="dm-wrap">
            <div className="dm-sec-head">
              <h2 className="dm-sec-title">
                {t.menu.title1} <em>{t.menu.titleEm}</em>
              </h2>
              <p className="dm-sec-note">{t.menu.note}</p>
            </div>
            <div className="dm-menu-grid">
              {t.menu.groups.map((group) => (
                <div className="dm-menu-group" key={group.name}>
                  <h3>
                    <span>{group.name}</span>
                    <span aria-hidden="true">✦</span>
                  </h3>
                  <ul className="dm-menu-list">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <span className="dm-menu-name">
                          {item.name}
                          <small>{item.desc}</small>
                        </span>
                        <span className="dm-menu-dots" aria-hidden="true" />
                        <span className="dm-menu-price">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="dm-menu-note">{t.menu.note}</p>
          </div>
        </section>

        <section className="dm-section dm-section--line">
          <div className="dm-wrap">
            <div className="dm-gallery">
              {[
                "/work/nahla/cup.jpg",
                "/work/nahla/croissant.jpg",
                "/work/nahla/breakfast.jpg",
                "/work/nahla/pour.jpg",
              ].map((src, index) => (
                <div className="dm-media" key={src}>
                  <Image
                    src={src}
                    alt={t.gallery[index]}
                    fill
                    sizes="(max-width: 700px) 46vw, 23vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="dm-section dm-section--line" id="visit">
          <div className="dm-wrap dm-two">
            <div className="dm-copy">
              <span className="dm-kicker">{t.visit.kicker}</span>
              <h2 className="dm-sec-title">
                {t.visit.title1} <em>{t.visit.titleEm}</em>
              </h2>
              <p>{t.visit.p1}</p>
              <ul className="dm-info-list">
                <li>
                  <span>01</span>
                  <div>
                    <strong>{t.visit.addressLabel}</strong>
                    <p>{t.visit.address}</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>{t.visit.noteLabel}</strong>
                    <p>{t.visit.note}</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <div className="dm-panel">
                <p className="dm-kicker">{t.visit.hoursLabel}</p>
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
              <div className="dm-media dm-media--wide" style={{ marginTop: 18 }}>
                <Image
                  src="/work/nahla/beans.jpg"
                  alt={t.visit.alt}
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
              <Link href="/cafes" className="al-contact-link">
                {t.contact.cafes}
                <ArrowUpRight />
              </Link>
              <br />
              <Link
                href="/work"
                className="al-contact-link"
                style={{ marginInlineStart: 18 }}
              >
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
