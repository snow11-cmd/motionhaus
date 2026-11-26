/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

const copy = {
  en: {
    eyebrow: "404 / Off the scroll",
    title1: "Lost the ",
    titleEm: "thread.",
    body: "This direction does not exist, or it has moved. Head back to selected work and find a page that knows where it is going.",
    cta: "Back to selected work",
  },
  ar: {
    eyebrow: "404 / خارج التمرير",
    title1: "فقدت ",
    titleEm: "الخيط.",
    body: "هذا الاتجاه غير موجود أو انتقل. عد إلى الأعمال المختارة واعثر على صفحة تعرف إلى أين تتجه.",
    cta: "عد إلى الأعمال المختارة",
  },
} as const;

export default async function NotFound() {
  const locale = await getLocale();
  const text = copy[locale];

  return (
    <section className="mh-shell">
      <div className="mh-not-found">
        <span className="mh-eyebrow">{text.eyebrow}</span>
        <h1>
          {text.title1}
          <em>{text.titleEm}</em>
        </h1>
        <p>{text.body}</p>
        <Link className="mh-button" href="/templates">
          {text.cta}
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
