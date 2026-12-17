"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Hides portfolio chrome (skip link, footer) on standalone concept demo
 * routes so they can be embedded in the work preview frame or opened full
 * screen as a clean site of their own.
 */
export function DemoHide({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/demo" || pathname?.startsWith("/demo/")) return null;
  return <>{children}</>;
}
