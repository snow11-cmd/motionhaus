"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { FormEvent, useState } from "react";
import { getUi } from "@/lib/i18n";
import { ArrowRight, CheckIcon } from "./icons";
import { useLocale } from "./locale-provider";

export function NewsletterForm() {
  const locale = useLocale();
  const copy = getUi(locale);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mh-newsletter-success" role="status">
        <CheckIcon />
        <span>{copy.newsletter.success}</span>
      </div>
    );
  }

  return (
    <form className="mh-newsletter" onSubmit={onSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        {copy.newsletter.label}
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={copy.newsletter.placeholder}
        autoComplete="email"
      />
      <button type="submit" aria-label={copy.newsletter.subscribe}>
        <ArrowRight />
      </button>
    </form>
  );
}
