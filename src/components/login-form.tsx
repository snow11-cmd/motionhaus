"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth-provider";
import { ArrowRight, MailIcon } from "./icons";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useLocale } from "./locale-provider";

function getNextPath() {
  if (typeof window === "undefined") return "/account";
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//")
    ? next
    : "/account";
}

const copy = {
  en: {
    setupLabel: "Setup needed",
    setupBodyStart: "Add ",
    setupBodyMid: " and ",
    setupBodyEnd:
      " to .env.local, then restart the dev server. The rest of the portfolio works without auth.",
    noSupabase:
      "Supabase is not configured yet. Add the public Supabase keys to continue.",
    linkSent: "Link sent.",
    sentMessage: "Check your inbox. The link expires after a short while.",
    differentEmail: "Use a different email",
    emailLabel: "Email address",
    placeholder: "you@studio.com",
    sending: "Sending link...",
    send: "Send magic link",
  },
  ar: {
    setupLabel: "الإعداد مطلوب",
    setupBodyStart: "أضف ",
    setupBodyMid: " و",
    setupBodyEnd:
      " إلى .env.local، ثم أعد تشغيل خادم التطوير. تعمل بقية أقسام المعرض دون مصادقة.",
    noSupabase: "Supabase غير مهيأ بعد. أضف مفاتيح Supabase العامة للمتابعة.",
    linkSent: "أُرسل الرابط.",
    sentMessage: "تحقق من بريدك. ينتهي صلاحية الرابط بعد فترة قصيرة.",
    differentEmail: "استخدم بريدًا مختلفًا",
    emailLabel: "البريد الإلكتروني",
    placeholder: "you@studio.com",
    sending: "جارٍ إرسال الرابط...",
    send: "أرسل رابط الدخول",
  },
} as const;

export function LoginForm() {
  const locale = useLocale();
  const text = copy[locale];
  const { configured, loading, user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && user) router.replace("/account");
  }, [loading, router, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setStatus("error");
      setMessage(text.noSupabase);
      return;
    }

    setStatus("sending");
    setMessage("");

    const next = getNextPath();
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: redirectTo },
    });

    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }

    setStatus("sent");
    setMessage(text.sentMessage);
  }

  if (!configured) {
    return (
      <div className="mh-auth-setup">
        <span className="mh-auth-setup-label">{text.setupLabel}</span>
        <p>
          {text.setupBodyStart}
          <code>NEXT_PUBLIC_SUPABASE_URL</code>
          {text.setupBodyMid}
          <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>
          {text.setupBodyEnd}
        </p>
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div className="mh-auth-success" role="status">
        <span className="mh-auth-success-icon">
          <MailIcon />
        </span>
        <h3>{text.linkSent}</h3>
        <p>{message}</p>
        <button
          type="button"
          className="mh-text-button"
          onClick={() => setStatus("idle")}
        >
          {text.differentEmail}
        </button>
      </div>
    );
  }

  return (
    <form className="mh-auth-form" onSubmit={handleSubmit}>
      <label className="mh-field">
        <span>{text.emailLabel}</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder={text.placeholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === "sending"}
        />
      </label>
      {status === "error" ? (
        <p className="mh-form-error" role="alert">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        className="mh-button mh-auth-submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? text.sending : text.send}
        <ArrowRight />
      </button>
    </form>
  );
}
