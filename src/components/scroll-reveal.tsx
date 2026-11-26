"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let observer: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    // Wait for the streamed Suspense boundaries to finish hydrating before
    // touching the DOM. Otherwise React sees the classes added here as a
    // server/client mismatch on routes that render asynchronously.
    const timer = window.setTimeout(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.classList.remove("reveal-ready");
        return;
      }

      const seen = new WeakSet<Element>();

      const reveal = (node: HTMLElement) => {
        if (seen.has(node) || node.classList.contains("is-visible")) return;
        seen.add(node);

        if (node.getBoundingClientRect().top < window.innerHeight * 0.92) {
          node.classList.add("is-visible");
        } else {
          observer?.observe(node);
        }
      };

      const scan = (container: ParentNode) => {
        if (
          container instanceof HTMLElement &&
          container.matches("[data-reveal]")
        ) {
          reveal(container);
        }
        container
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((node) => reveal(node));
      };

      root.classList.add("reveal-ready");

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
      );

      scan(document);

      // Filtering and sorting in the library mounts fresh cards. Reveal those
      // as they arrive instead of leaving them hidden behind the reveal CSS.
      mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node instanceof HTMLElement) scan(node);
          });
        });
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }, 240);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
