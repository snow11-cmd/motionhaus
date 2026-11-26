"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "./icons";
import { useLocale } from "./locale-provider";

const copy = {
  en: { signOut: "Sign out", signingOut: "Signing out..." },
  ar: { signOut: "تسجيل الخروج", signingOut: "جارٍ تسجيل الخروج..." },
} as const;

export function SignOutButton() {
  const locale = useLocale();
  const text = copy[locale];
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  return (
    <button
      type="button"
      className="mh-button mh-button--ghost"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        await fetch("/auth/signout", { method: "POST" });
        router.push("/");
        router.refresh();
      }}
    >
      {loading ? text.signingOut : text.signOut}
      <ArrowRight />
    </button>
  );
}
