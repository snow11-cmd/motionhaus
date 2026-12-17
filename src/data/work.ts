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
  image: string;
  imagePosition?: string;
  year: string;
  name: Record<Locale, string>;
  meta: Record<Locale, string>;
  summary: Record<Locale, string>;
  tags: Record<Locale, string[]>;
  cta: Record<Locale, string>;
  services: Record<Locale, string>;
}

export const workProjects: WorkProject[] = [
  {
    slug: "nahla-coffee",
    href: "/work/nahla-coffee",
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
    cta: { en: "Open the café demo", ar: "افتح نموذج المقهى" },
    services: {
      en: "Art direction, copy structure, design, front-end build",
      ar: "إدارة فنية، ترتيب المحتوى، تصميم، تطوير واجهة",
    },
  },
  {
    slug: "atelier-nord",
    href: "/work/atelier-nord",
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
    cta: { en: "Open the fashion demo", ar: "افتح نموذج الأزياء" },
    services: {
      en: "Visual direction, typography, design, front-end build",
      ar: "إدارة بصرية، طباعة، تصميم، تطوير واجهة",
    },
  },
  {
    slug: "nour-clinic",
    href: "/work/nour-clinic",
    image: "/work/nour/hero.jpg",
    year: "2026",
    name: { en: "Nour Clinic", ar: "نور كلينك" },
    meta: {
      en: "Family medicine & dental · Dubai · Concept",
      ar: "طب عائلة وأسنان · دبي · نموذج",
    },
    summary: {
      en: "Calm, credible healthcare design: services, doctors, visiting hours and an appointment journey that stays simple.",
      ar: "تصميم طبي هادئ وموثوق: الخدمات، الأطباء، ساعات الزيارة، وتجربة حجز تبقى بسيطة.",
    },
    tags: {
      en: ["Services", "Doctors", "Appointment journey", "Bilingual EN / AR"],
      ar: ["الخدمات", "الأطباء", "مسار الحجز", "عربي / إنجليزي"],
    },
    cta: { en: "Open the clinic demo", ar: "افتح نموذج العيادة" },
    services: {
      en: "Content structure, art direction, design, front-end build",
      ar: "هيكلة المحتوى، إدارة فنية، تصميم، تطوير واجهة",
    },
  },
];

export function getWorkProject(slug: string) {
  return workProjects.find((project) => project.slug === slug);
}
