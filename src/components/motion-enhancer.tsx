"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useEffect } from "react";

const TILT_SELECTOR = ".mh-card, .mh-plan, .mh-stack-card, .mh-journal-card";
const MAGNET_SELECTOR =
  ".mh-button, .mh-intro-enter, .mh-icon-button, .mh-lang-toggle, .mh-link-arrow";

/**
 * Adds the site-wide pointer language: cursor spotlight, card tilt with a
 * moving highlight, and magnetic buttons. All effects are delegated from the
 * document so filtered/streamed cards keep working without re-binding.
 */
export function MotionEnhancer() {
  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (!finePointer) return;

    const glow = document.createElement("div");
    glow.className = "mh-cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let glowX = pointerX;
    let glowY = pointerY;
    let frame = 0;
    let tiltEl: HTMLElement | null = null;
    let magnetEl: HTMLElement | null = null;

    const paint = () => {
      frame = 0;
      glowX += (pointerX - glowX) * 0.12;
      glowY += (pointerY - glowY) * 0.12;
      glow.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(2)}px, 0)`;
      if (
        Math.abs(pointerX - glowX) > 0.4 ||
        Math.abs(pointerY - glowY) > 0.4
      ) {
        frame = window.requestAnimationFrame(paint);
      }
    };

    const queuePaint = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    const releaseTilt = () => {
      if (!tiltEl) return;
      tiltEl.classList.remove("is-tilting");
      tiltEl.style.removeProperty("--rx");
      tiltEl.style.removeProperty("--ry");
      tiltEl.style.removeProperty("--spot-x");
      tiltEl.style.removeProperty("--spot-y");
      tiltEl = null;
    };

    const releaseMagnet = () => {
      if (!magnetEl) return;
      magnetEl.classList.remove("is-magnetic");
      magnetEl.style.removeProperty("--mx");
      magnetEl.style.removeProperty("--my");
      magnetEl = null;
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      glow.classList.add("is-on");
      queuePaint();

      const target = event.target as Element | null;
      const tilt = target?.closest<HTMLElement>(TILT_SELECTOR) ?? null;

      if (tilt !== tiltEl) {
        releaseTilt();
        tiltEl = tilt;
      }

      if (tilt) {
        const rect = tilt.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        tilt.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${((px - 0.5) * 8).toFixed(2)}deg`);
        tilt.style.setProperty("--spot-x", `${(px * 100).toFixed(2)}%`);
        tilt.style.setProperty("--spot-y", `${(py * 100).toFixed(2)}%`);
        tilt.classList.add("is-tilting");
      }

      const magnet = target?.closest<HTMLElement>(MAGNET_SELECTOR) ?? null;

      if (magnet !== magnetEl) {
        releaseMagnet();
        magnetEl = magnet;
      }

      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.24;
        magnet.style.setProperty("--mx", `${dx.toFixed(2)}px`);
        magnet.style.setProperty("--my", `${dy.toFixed(2)}px`);
        magnet.classList.add("is-magnetic");
      }
    };

    const onPointerLeave = () => {
      glow.classList.remove("is-on");
      releaseTilt();
      releaseMagnet();
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    // The intro unmounts after entering; make sure no stale state survives it.
    const observer = new MutationObserver(() => {
      if (!document.querySelector(".mh-intro")) {
        releaseTilt();
        releaseMagnet();
      }
      root.classList.add("mh-fx-ready");
    });
    observer.observe(document.body, { childList: true, subtree: true });
    root.classList.add("mh-fx-ready");

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      releaseTilt();
      releaseMagnet();
      glow.remove();
      root.classList.remove("mh-fx-ready");
    };
  }, []);

  // The hero motion switch pauses decorative CSS animation without changing
  // the page content. It stays available on touch devices too.
  useEffect(() => {
    const button = document.querySelector<HTMLButtonElement>(
      "[data-motion-toggle]",
    );
    if (!button) return;

    const root = document.documentElement;
    const label = button.querySelector<HTMLElement>("[data-motion-label]");
    const pauseLabel = button.dataset.pauseLabel ?? "Pause motion";
    const playLabel = button.dataset.playLabel ?? "Play motion";

    const sync = (paused: boolean) => {
      root.classList.toggle("sh-motion-paused", paused);
      button.setAttribute("aria-pressed", String(paused));
      if (label) label.textContent = paused ? playLabel : pauseLabel;
    };

    const onClick = () => {
      sync(!root.classList.contains("sh-motion-paused"));
    };

    sync(false);
    button.addEventListener("click", onClick);

    return () => {
      button.removeEventListener("click", onClick);
      root.classList.remove("sh-motion-paused");
    };
  }, []);

  return null;
}
