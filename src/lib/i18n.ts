/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

export type Locale = "en" | "ar";

export const LOCALE_COOKIE = "abdolabs-locale";

export const locales: Locale[] = ["en", "ar"];

export function isRtl(locale: Locale) {
  return locale === "ar";
}

const en = {
  common: {
    home: "AbdoLabs home",
    switchToArabic: "Switch to Arabic",
    switchToEnglish: "Switch to English",
    projectSubject: "Project enquiry",
    replyNote: "Replies by email, Telegram or Instagram.",
  },
  nav: {
    label: "Main navigation",
    mobileLabel: "Mobile navigation",
    work: "Work",
    saved: "Saved",
    studio: "Studio",
    journal: "Journal",
    pricing: "Pricing",
    search: "Search",
    searchLabel: "Search selected work",
    account: "Account",
    signIn: "Sign in",
    startProject: "Start a project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuIndex: "Index / 2026",
    footerNote: "Independent design & development · 2026",
  },
  contact: {
    email: "Email",
    telegram: "Telegram",
    instagram: "Instagram",
  },
  footer: {
    intro:
      "Independent web design and front-end development. I build editorial, motion-led websites — designed from scratch, written in code and shipped with care.",
    contact: "Direct contact",
    newsletter: "One dispatch a month. New builds, notes on motion.",
    work: "Work",
    allWork: "All work",
    openLicense: "Live previews",
    studio: "Studio",
    about: "About",
    journal: "Journal",
    pricing: "Pricing",
    elsewhere: "Elsewhere",
    ownership: "Ownership & credits",
    independent: "Independent · 2026",
    copyright:
      "© 2026 Abdo Osmani / AbdoLabs. All rights reserved. Previews and builds are signed original work.",
    license: "Every preview is display-only.",
    credits: "Credits and ownership",
    backToTop: "Back to top",
  },
  newsletter: {
    label: "Email address",
    placeholder: "Email address",
    subscribe: "Subscribe",
    success: "You’re on the list. One dispatch a month, no noise.",
    error: "Couldn’t subscribe just now. Please try again.",
  },
  search: {
    title: "Search selected work",
    placeholder: "Search directions, categories, formats...",
    inputLabel: "Search directions",
    close: "Close search",
    results: "Results",
    start: "Start here",
    empty: "No direction found for",
    clear: "Clear search",
    enter: "Enter opens the first direction",
    escape: "to close",
  },
  explorer: {
    searchLabel: "Search directions",
    placeholder: "Search a direction, a category, a format...",
    clearSearch: "Clear search",
    filterLabel: "Filter by category",
    all: "All",
    openLicense: "Live previews",
    sortLabel: "Sort directions",
    featured: "Featured first",
    az: "A–Z",
    newest: "Newest first",
    showing: "of",
    directions: "directions",
    reset: "Reset filters",
    hint: "Every preview is display-only, signed and shown for reference.",
    noMatch: "No match / 00",
    emptyTitle: "No direction found.",
    emptyBody:
      "Try a different category or clear the filters. New work is still being added.",
    clearFilters: "Clear filters",
    openAll: "Open all selected work",
    more: "more directions inside.",
  },
  card: {
    open: "Open direction",
    openLicense: "Live preview",
    studio: "Studio build",
    concept: "Concept",
    previewOnly: "Preview only",
    inDevelopment: "In development",
    direction: "website direction",
  },
  categories: {
    Portfolio: "Portfolio",
    Travel: "Travel",
    Ecommerce: "Ecommerce",
    "3D": "3D",
    Agency: "Agency",
    Wellness: "Wellness",
    SaaS: "SaaS",
    Fintech: "Fintech",
    Music: "Music",
  },
  status: {
    free: "Live preview",
    studio: "Studio build",
    concept: "Concept",
  },
} as const;

export type UiCopy = {
  common: {
    home: string;
    switchToArabic: string;
    switchToEnglish: string;
    projectSubject: string;
    replyNote: string;
  };
  nav: {
    label: string;
    mobileLabel: string;
    work: string;
    saved: string;
    studio: string;
    journal: string;
    pricing: string;
    search: string;
    searchLabel: string;
    account: string;
    signIn: string;
    startProject: string;
    openMenu: string;
    closeMenu: string;
    menuIndex: string;
    footerNote: string;
  };
  contact: { email: string; telegram: string; instagram: string };
  footer: {
    intro: string;
    contact: string;
    newsletter: string;
    work: string;
    allWork: string;
    openLicense: string;
    studio: string;
    about: string;
    journal: string;
    pricing: string;
    elsewhere: string;
    ownership: string;
    independent: string;
    copyright: string;
    license: string;
    credits: string;
    backToTop: string;
  };
  newsletter: {
    label: string;
    placeholder: string;
    subscribe: string;
    success: string;
    error: string;
  };
  search: {
    title: string;
    placeholder: string;
    inputLabel: string;
    close: string;
    results: string;
    start: string;
    empty: string;
    clear: string;
    enter: string;
    escape: string;
  };
  explorer: {
    searchLabel: string;
    placeholder: string;
    clearSearch: string;
    filterLabel: string;
    all: string;
    openLicense: string;
    sortLabel: string;
    featured: string;
    az: string;
    newest: string;
    showing: string;
    directions: string;
    reset: string;
    hint: string;
    noMatch: string;
    emptyTitle: string;
    emptyBody: string;
    clearFilters: string;
    openAll: string;
    more: string;
  };
  card: {
    open: string;
    openLicense: string;
    studio: string;
    concept: string;
    previewOnly: string;
    inDevelopment: string;
    direction: string;
  };
  categories: Record<string, string>;
  status: { free: string; studio: string; concept: string };
};

const ar: UiCopy = {
  common: {
    home: "الصفحة الرئيسية لـ AbdoLabs",
    switchToArabic: "التبديل إلى العربية",
    switchToEnglish: "التبديل إلى الإنجليزية",
    projectSubject: "استفسار عن مشروع",
    replyNote: "أرد عبر البريد أو تلغرام أو إنستغرام.",
  },
  nav: {
    label: "التنقل الرئيسي",
    mobileLabel: "تنقل الجوال",
    work: "الأعمال",
    saved: "المحفوظات",
    studio: "الاستوديو",
    journal: "المدوّنة",
    pricing: "الأسعار",
    search: "بحث",
    searchLabel: "ابحث في الأعمال المختارة",
    account: "الحساب",
    signIn: "تسجيل الدخول",
    startProject: "ابدأ مشروعًا",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
    menuIndex: "الفهرس / 2026",
    footerNote: "تصميم وتطوير مستقل · 2026",
  },
  contact: {
    email: "البريد",
    telegram: "تلغرام",
    instagram: "إنستغرام",
  },
  footer: {
    intro:
      "تصميم مواقع وتطوير واجهات أمامية مستقل. أبني مواقع تحريرية قائمة على الحركة، مصممة من الصفر ومكتوبة بالكود ومُسلّمة بعناية.",
    contact: "تواصل مباشر",
    newsletter: "رسالة واحدة شهريًا. أعمال جديدة وملاحظات عن الحركة.",
    work: "الأعمال",
    allWork: "كل الأعمال",
    openLicense: "معاينات حية",
    studio: "الاستوديو",
    about: "عني",
    journal: "المدوّنة",
    pricing: "الأسعار",
    elsewhere: "أماكن أخرى",
    ownership: "الملكية والحقوق",
    independent: "مستقل · 2026",
    copyright:
      "© 2026 عبدو عثماني / AbdoLabs. جميع الحقوق محفوظة. المعاينات والأعمال موقّعة وأصلية.",
    license: "كل معاينة للعرض فقط.",
    credits: "الإسناد والملكية",
    backToTop: "إلى الأعلى",
  },
  newsletter: {
    label: "البريد الإلكتروني",
    placeholder: "البريد الإلكتروني",
    subscribe: "اشترك",
    success: "أنت على القائمة. رسالة واحدة شهريًا، بلا ضجيج.",
    error: "تعذّر الاشتراك الآن. حاول مرة أخرى.",
  },
  search: {
    title: "ابحث في الأعمال المختارة",
    placeholder: "ابحث عن اتجاه أو فئة أو صيغة...",
    inputLabel: "ابحث في الاتجاهات",
    close: "أغلق البحث",
    results: "النتائج",
    start: "ابدأ هنا",
    empty: "لا يوجد اتجاه مطابق لـ",
    clear: "امسح البحث",
    enter: "Enter يفتح الاتجاه الأول",
    escape: "للإغلاق",
  },
  explorer: {
    searchLabel: "ابحث في الاتجاهات",
    placeholder: "ابحث عن اتجاه أو فئة أو صيغة...",
    clearSearch: "امسح البحث",
    filterLabel: "تصفية حسب الفئة",
    all: "الكل",
    openLicense: "معاينات حية",
    sortLabel: "ترتيب الاتجاهات",
    featured: "المميز أولًا",
    az: "أ–ي",
    newest: "الأحدث أولًا",
    showing: "من أصل",
    directions: "اتجاهًا",
    reset: "إعادة ضبط الفلاتر",
    hint: "كل معاينة للعرض فقط، موقّعة وتُعرض كمرجع.",
    noMatch: "لا نتائج / 00",
    emptyTitle: "لم يتم العثور على اتجاه.",
    emptyBody: "جرّب فئة مختلفة أو امسح الفلاتر. ما زالت أعمال جديدة تُضاف.",
    clearFilters: "امسح الفلاتر",
    openAll: "افتح كل الأعمال المختارة",
    more: "اتجاهات إضافية.",
  },
  card: {
    open: "افتح الاتجاه",
    openLicense: "معاينة حية",
    studio: "مشروع استوديو",
    concept: "مفهوم",
    previewOnly: "معاينة فقط",
    inDevelopment: "قيد التطوير",
    direction: "اتجاه موقع",
  },
  categories: {
    Portfolio: "أعمال",
    Travel: "سفر",
    Ecommerce: "تجارة إلكترونية",
    "3D": "ثلاثي الأبعاد",
    Agency: "وكالات",
    Wellness: "عافية",
    SaaS: "SaaS",
    Fintech: "تقنية مالية",
    Music: "موسيقى",
  },
  status: {
    free: "معاينة حية",
    studio: "مشروع استوديو",
    concept: "مفهوم",
  },
};

export const ui: Record<Locale, UiCopy> = { en, ar };

export function getUi(locale: Locale): UiCopy {
  return ui[locale];
}

/**
 * Arabic count agreement: 1, 2, 3–10 and 11+ take different noun forms.
 * Forms may include {n} where the numeral belongs.
 */
export function arabicCount(
  count: number,
  forms: { one: string; two: string; few: string; many: string },
): string {
  if (count === 1) return forms.one;
  if (count === 2) return forms.two;
  const remainder = count % 100;
  const form = remainder >= 3 && remainder <= 10 ? forms.few : forms.many;
  return form.replace("{n}", String(count));
}
