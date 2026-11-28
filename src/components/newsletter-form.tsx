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

type Status = "idle" | "sending" | "success" | "error";

export function NewsletterForm() {
  const locale = useLocale();
  const copy = getUi(locale);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!value || status === "sending") return;

    setStatus("sending");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, locale, company }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="mh-newsletter-success" role="status">
        <CheckIcon />
        <span>{copy.newsletter.success}</span>
      </div>
    );
  }

  return (
    <>
      <form className="mh-newsletter" onSubmit={onSubmit} noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          {copy.newsletter.label}
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder={copy.newsletter.placeholder}
          autoComplete="email"
          disabled={status === "sending"}
        />
        <input
          className="mh-newsletter-honeypot"
          type="text"
          name="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <button
          type="submit"
          aria-label={copy.newsletter.subscribe}
          disabled={status === "sending"}
        >
          <ArrowRight />
        </button>
      </form>
      {status === "error" ? (
        <p className="mh-newsletter-error" role="alert">
          {copy.newsletter.error}
        </p>
      ) : null}
    </>
  );
}
