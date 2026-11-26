"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { getUi } from "@/lib/i18n";
import { InstagramIcon, MailIcon, TelegramIcon } from "./icons";
import { useLocale } from "./locale-provider";

const EMAIL = "abdouosmani1dz@gmail.com";
const TELEGRAM = "https://t.me/ROBIN_TM";
const INSTAGRAM =
  "https://www.instagram.com/i_zgq?srtk=MTVtdGc4cXl4a2dlcg%3D%3D&utm_source=qr";

interface ContactButtonsProps {
  className?: string;
  subject?: string;
  small?: boolean;
}

export function ContactButtons({
  className,
  subject,
  small = false,
}: ContactButtonsProps) {
  const locale = useLocale();
  const copy = getUi(locale);
  const size = small ? " mh-button--small" : "";
  const emailSubject = subject ?? copy.common.projectSubject;
  const emailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <div className={`mh-contact-buttons ${className ?? ""}`.trim()}>
      <a className={`mh-button${size}`} href={emailHref}>
        <MailIcon />
        {copy.contact.email}
      </a>
      <a
        className={`mh-button mh-button--ghost${size}`}
        href={TELEGRAM}
        target="_blank"
        rel="noreferrer"
      >
        <TelegramIcon />
        {copy.contact.telegram}
      </a>
      <a
        className={`mh-button mh-button--ghost${size}`}
        href={INSTAGRAM}
        target="_blank"
        rel="noreferrer"
      >
        <InstagramIcon />
        {copy.contact.instagram}
      </a>
    </div>
  );
}
