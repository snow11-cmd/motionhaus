"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useLocale } from "./locale-provider";
import { CONTACT, mailto } from "@/lib/contact";
import { ArrowUpRight, InstagramIcon, MailIcon } from "./icons";

interface ContactButtonsProps {
  className?: string;
  subject?: string;
  small?: boolean;
}

const labels = {
  en: {
    email: "Email me",
    instagram: "Instagram",
    subject: "Project enquiry",
  },
  ar: {
    email: "راسلني بالبريد",
    instagram: "إنستغرام",
    subject: "استفسار عن مشروع",
  },
} as const;

export function ContactButtons({
  className,
  subject,
  small = false,
}: ContactButtonsProps) {
  const locale = useLocale();
  const text = labels[locale];
  const size = small ? " al-btn--small" : "";

  return (
    <div className={`al-contact-buttons ${className ?? ""}`.trim()}>
      <a
        className={`al-btn al-btn--ink${size}`}
        href={mailto(subject ?? text.subject)}
      >
        <MailIcon />
        {text.email}
        <ArrowUpRight />
      </a>
      <a
        className={`al-btn al-btn--ghost${size}`}
        href={CONTACT.instagram}
        target="_blank"
        rel="noreferrer"
      >
        <InstagramIcon />
        {text.instagram}
      </a>
    </div>
  );
}
