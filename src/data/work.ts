/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Locale } from "@/lib/i18n";

export interface WorkProject {
  slug: string;
  href: string;
  demoHref: string;
  previewUrl: string;
  image: string;
  imagePosition?: string;
  year: string;
  name: Record<Locale, string>;
  meta: Record<Locale, string>;
  summary: Record<Locale, string>;
  tags: Record<Locale, string[]>;
  cta: Record<Locale, string>;
  services: Record<Locale, string>;
  sector: Record<Locale, string>;
  stack: Record<Locale, string>;
  deliverable: Record<Locale, string>;
  accent: string;
  stage: string;
}

export const workProjects: WorkProject[] = [
  {
    slug: "nahla-coffee",
    href: "/work/nahla-coffee",
    demoHref: "/demo/nahla-coffee",
    previewUrl: "nahlacoffee.example",
    image: "/work/nahla/hero.jpg",
    year: "2026",
    name: { en: "Nahla Coffee", ar: "نهلة كوفي" },
    meta: {
      en: "Specialty café · Dubai · Concept",
      ar: "مقهى قهوة مختصة · دبي · نموذج",
    },
    summary: {
      en: "A neighbourhood café with a menu that reads beautifully on a phone, plus the story, hours and location — in English and Arabic.",
      ar: "مقهى حيّ بمنيو مريح للقراءة على الجوال، مع الحكاية وساعات العمل والموقع — بالعربية والإنجليزية.",
    },
    tags: {
      en: ["Bilingual EN / AR", "Menu", "Visit info", "Mobile-first"],
      ar: ["عربي / إنجليزي", "منيو", "معلومات الزيارة", "مصمم للجوال"],
    },
    cta: { en: "Preview the café demo", ar: "عاين نموذج المقهى" },
    services: {
      en: "Art direction, copy structure, design, front-end build",
      ar: "إدارة فنية، ترتيب المحتوى، تصميم، تطوير واجهة",
    },
    sector: {
      en: "Hospitality / Café · Al Wasl, Dubai",
      ar: "ضيافة / مقهى · شارع الوصل، دبي",
    },
    stack: {
      en: "Next.js, TypeScript, hand-written CSS, next/image",
      ar: "Next.js، TypeScript، CSS مكتوب يدويًا، next/image",
    },
    deliverable: {
      en: "One-page bilingual café concept",
      ar: "موقع نموذج لمقهى من صفحة واحدة وبلغتين",
    },
    accent: "#8a6408",
    stage: "#fbf5e6",
  },
  {
    slug: "naar",
    href: "/work/naar",
    demoHref: "/demo/naar",
    previewUrl: "naar.example",
    image: "/work/naar/table.jpg",
    year: "2026",
    name: { en: "Naar", ar: "نار" },
    meta: {
      en: "Wood-fired restaurant · Al Quoz, Dubai · Concept",
      ar: "مطعم على الحطب · القوز، دبي · نموذج",
    },
    summary: {
      en: "A dark, confident restaurant site built around fire: a menu that reads like a reason to book, a moody room and a clear path to the table.",
      ar: "موقع مطعم داكن وواثق يتمحور حول النار: منيو يقرأ كسبب للحجز، أجواء مكان دافئة، ومسار واضح إلى الطاولة.",
    },
    tags: {
      en: ["Restaurant menu", "Reservations", "Dark art direction", "Bilingual EN / AR"],
      ar: ["منيو مطعم", "حجوزات", "إدارة فنية داكنة", "عربي / إنجليزي"],
    },
    cta: { en: "Preview the restaurant demo", ar: "عاين نموذج المطعم" },
    services: {
      en: "Art direction, menu structure, design, front-end build",
      ar: "إدارة فنية، هيكلة المنيو، تصميم، تطوير واجهة",
    },
    sector: {
      en: "Hospitality / Restaurant · Al Quoz, Dubai",
      ar: "ضيافة / مطعم · القوز، دبي",
    },
    stack: {
      en: "Next.js, TypeScript, hand-written CSS, next/image",
      ar: "Next.js، TypeScript، CSS مكتوب يدويًا، next/image",
    },
    deliverable: {
      en: "One-page bilingual restaurant concept",
      ar: "موقع نموذج لمطعم من صفحة واحدة وبلغتين",
    },
    accent: "#c0202a",
    stage: "#151517",
  },
  {
    slug: "atelier-nord",
    href: "/work/atelier-nord",
    demoHref: "/demo/atelier-nord",
    previewUrl: "ateliernord.example",
    image: "/work/atelier/hero.jpg",
    year: "2026",
    name: { en: "Atelier Nord", ar: "أتولييه نور" },
    meta: {
      en: "Clothing label · Concept",
      ar: "علامة ملابس · نموذج",
    },
    summary: {
      en: "A quiet, editorial lookbook for a small-batch clothing label: the collection, the fabrics and a clear path to enquire.",
      ar: "لوك بوك هادئ وأنيق لعلامة ملابس بإنتاج محدود: التشكيلة، الأقمشة، ومسار واضح للتواصل.",
    },
    tags: {
      en: ["Lookbook", "Catalogue", "Editorial layout", "Responsive"],
      ar: ["لوك بوك", "كتالوج", "تخطيط تحريري", "متجاوب"],
    },
    cta: { en: "Preview the fashion demo", ar: "عاين نموذج الأزياء" },
    services: {
      en: "Visual direction, typography, design, front-end build",
      ar: "إدارة بصرية، طباعة، تصميم، تطوير واجهة",
    },
    sector: {
      en: "Fashion / Clothing label",
      ar: "أزياء / علامة ملابس",
    },
    stack: {
      en: "Next.js, TypeScript, hand-written CSS, next/image",
      ar: "Next.js، TypeScript، CSS مكتوب يدويًا، next/image",
    },
    deliverable: {
      en: "One-page bilingual lookbook concept",
      ar: "موقع نموذج للوك بوك من صفحة واحدة وبلغتين",
    },
    accent: "#7a1f2b",
    stage: "#f4e9e6",
  },
  {
    slug: "sila",
    href: "/work/sila",
    demoHref: "/demo/sila",
    previewUrl: "sila.example",
    image: "/work/sila/look-01.jpg",
    imagePosition: "center 30%",
    year: "2026",
    name: { en: "Sila", ar: "صلة" },
    meta: {
      en: "3D clothing label · Dubai · Concept",
      ar: "علامة ملابس ثلاثية الأبعاد · دبي · نموذج",
    },
    summary: {
      en: "A fashion label built around an interactive 3D fit room: turn a heavyweight T-shirt and relaxed trousers in several colourways, inspect seams and read the measurements, then move through the collection and fabric notes.",
      ar: "علامة أزياء تقوم حول غرفة قياس ثلاثية الأبعاد تفاعلية: أدر تيشيرت ثقيل الوزن وبنطلون مريح بدرجات ألوان عديدة، افحص الخياطة واقرأ المقاسات، ثم تنقّل في التشكيلة وملاحظات الأقمشة.",
    },
    tags: {
      en: ["WebGL / 3D", "Fit room · tee & trousers", "Lookbook", "Bilingual EN / AR"],
      ar: ["WebGL / ثلاثي الأبعاد", "غرفة قياس · تيشيرت وبنطلون", "لوك بوك", "عربي / إنجليزي"],
    },
    cta: { en: "Preview the 3D fashion demo", ar: "عاين نموذج الأزياء ثلاثي الأبعاد" },
    services: {
      en: "3D direction, WebGL development, art direction, design, front-end build",
      ar: "إدارة ثلاثية الأبعاد، تطوير WebGL، إدارة فنية، تصميم، تطوير واجهة",
    },
    sector: {
      en: "Fashion / 3D retail · Dubai",
      ar: "أزياء / تجزئة ثلاثية الأبعاد · دبي",
    },
    stack: {
      ar: "Next.js، TypeScript، Three.js / WebGL، هندسة مجسّمات قطع بيدويًا، CSS مكتوب يدويًا",
      en: "Next.js, TypeScript, Three.js / WebGL, procedural garment geometry, hand-written CSS",
    },
    deliverable: {
      ar: "موقع نموذج للأزياء من صفحة واحدة مع غرفة قياس قطع حيّة",
      en: "One-page 3D fashion concept with a live garment fit room",
    },
    accent: "#0b20a8",
    stage: "#111216",
  },
  {
    slug: "mada-interiors",
    href: "/work/mada-interiors",
    demoHref: "/demo/mada-interiors",
    previewUrl: "mada.example",
    image: "/work/mada/wall.jpg",
    year: "2026",
    name: { en: "Mada Interiors", ar: "مدى للتصميم الداخلي" },
    meta: {
      en: "Interior design studio · Dubai · Concept",
      ar: "استوديو تصميم داخلي · دبي · نموذج",
    },
    summary: {
      en: "A restrained, gallery-like portfolio for an interiors studio: fictional Dubai projects, a materials ethos and an enquiry path that feels like the start of a conversation.",
      ar: "بورتفوليو هادئ يشبه صالة عرض لاستوديو تصميم داخلي: مشاريع دبي افتراضية، فلسفة مواد، ومسار استفسار يبدو كبداية حوار.",
    },
    tags: {
      en: ["Portfolio", "Project index", "Editorial layout", "Bilingual EN / AR"],
      ar: ["بورتفوليو", "فهرس مشاريع", "تخطيط تحريري", "عربي / إنجليزي"],
    },
    cta: { en: "Preview the interiors demo", ar: "عاين نموذج التصميم الداخلي" },
    services: {
      en: "Art direction, copy structure, design, front-end build",
      ar: "إدارة فنية، ترتيب المحتوى، تصميم، تطوير واجهة",
    },
    sector: {
      en: "Interiors / Architecture · Dubai",
      ar: "تصميم داخلي / عمارة · دبي",
    },
    stack: {
      en: "Next.js, TypeScript, hand-written CSS, next/image",
      ar: "Next.js، TypeScript، CSS مكتوب يدويًا، next/image",
    },
    deliverable: {
      en: "Four-section bilingual studio concept",
      ar: "موقع نموذج لاستوديو من أربعة أقسام وبلغتين",
    },
    accent: "#17495e",
    stage: "#eef0ed",
  },
  {
    slug: "nour-clinic",
    href: "/work/nour-clinic",
    demoHref: "/demo/nour-clinic",
    previewUrl: "nourclinic.example",
    image: "/work/nour/hero.jpg",
    year: "2026",
    name: { en: "Nour Clinic", ar: "نور كلينك" },
    meta: {
      en: "Family medicine & dental · Dubai · Concept",
      ar: "طب عائلة وأسنان · دبي · نموذج",
    },
    summary: {
      en: "Calm, credible healthcare design: services, fictional doctors, visiting hours and an appointment journey that stays simple.",
      ar: "تصميم طبي هادئ وموثوق: الخدمات، أطباء افتراضيون، ساعات الزيارة، وتجربة حجز تبقى بسيطة.",
    },
    tags: {
      en: ["Services", "Doctors", "Appointment journey", "Bilingual EN / AR"],
      ar: ["الخدمات", "الأطباء", "مسار الحجز", "عربي / إنجليزي"],
    },
    cta: { en: "Preview the clinic demo", ar: "عاين نموذج العيادة" },
    services: {
      en: "Content structure, art direction, design, front-end build",
      ar: "هيكلة المحتوى، إدارة فنية، تصميم، تطوير واجهة",
    },
    sector: {
      en: "Healthcare / Clinic · Jumeirah, Dubai",
      ar: "رعاية صحية / عيادة · جميرا، دبي",
    },
    stack: {
      en: "Next.js, TypeScript, hand-written CSS, next/image",
      ar: "Next.js، TypeScript، CSS مكتوب يدويًا، next/image",
    },
    deliverable: {
      en: "One-page bilingual clinic concept",
      ar: "موقع نموذج لعيادة من صفحة واحدة وبلغتين",
    },
    accent: "#2e6b58",
    stage: "#f2f5f0",
  },
];

export function getWorkProject(slug: string) {
  return workProjects.find((project) => project.slug === slug);
}
