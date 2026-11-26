"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "./icons";

interface CheckoutButtonProps {
  plan: "pro" | "studio";
  label: string;
  className?: string;
}

export function CheckoutButton({
  plan,
  label,
  className = "",
}: CheckoutButtonProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleClick() {
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = (await response.json()) as { url?: string; error?: string };

      if (response.status === 401) {
        router.push(`/login?next=${encodeURIComponent("/pricing")}`);
        return;
      }

      if (!response.ok || !data.url) {
        setStatus("error");
        setMessage(data.error ?? "Checkout is not available yet.");
        return;
      }

      window.location.href = data.url;
    } catch {
      setStatus("error");
      setMessage("Could not start checkout. Try again.");
    }
  }

  return (
    <div className={`mh-checkout ${className}`.trim()}>
      <button
        type="button"
        className="mh-button"
        onClick={handleClick}
        disabled={status === "loading"}
      >
        {status === "loading" ? "Opening checkout..." : label}
        <ArrowRight />
      </button>
      {status === "error" ? (
        <span className="mh-checkout-error" role="status">
          {message}
        </span>
      ) : null}
    </div>
  );
}
