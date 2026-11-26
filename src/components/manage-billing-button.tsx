"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useState } from "react";
import { ExternalIcon } from "./icons";
import { useLocale } from "./locale-provider";

const copy = {
  en: {
    manage: "Manage billing",
    loading: "Opening portal...",
    error: "Billing is not available yet.",
  },
  ar: {
    manage: "إدارة الفواتير",
    loading: "جارٍ فتح البوابة...",
    error: "الفواتير غير متاحة بعد.",
  },
} as const;

export function ManageBillingButton() {
  const locale = useLocale();
  const text = copy[locale];
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleClick() {
    setStatus("loading");
    setMessage("");

    const response = await fetch("/api/stripe/portal", { method: "POST" });
    const data = (await response.json()) as { url?: string; error?: string };

    if (!response.ok || !data.url) {
      setStatus("error");
      setMessage(data.error ?? text.error);
      return;
    }

    window.location.href = data.url;
  }

  return (
    <div className="mh-billing-action">
      <button
        type="button"
        className="mh-button mh-button--ghost"
        onClick={handleClick}
        disabled={status === "loading"}
      >
        {status === "loading" ? text.loading : text.manage}
        <ExternalIcon />
      </button>
      {status === "error" ? (
        <span className="mh-checkout-error" role="status">
          {message}
        </span>
      ) : null}
    </div>
  );
}
