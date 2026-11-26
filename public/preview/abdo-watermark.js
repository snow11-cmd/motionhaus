(() => {
  if (window.__abdoLabsWatermark) return;
  window.__abdoLabsWatermark = true;

  const placeMark = () => {
    if (document.getElementById("abdo-labs-watermark")) return;

    const host = document.createElement("div");
    host.id = "abdo-labs-watermark";
    host.setAttribute("data-owner", "AbdoLabs");
    host.style.cssText =
      "all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;";

    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        :host { all: initial; }
        .layer { position: fixed; inset: 0; pointer-events: none; }
        .ghost {
          position: fixed;
          inset: 0;
          display: grid;
          place-items: center;
          color: rgba(127, 127, 127, 0.09);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(48px, 13vw, 190px);
          font-style: italic;
          letter-spacing: -0.06em;
          line-height: 1;
          transform: rotate(-24deg);
          user-select: none;
          white-space: nowrap;
        }
        .badge {
          position: fixed;
          bottom: 16px;
          left: 16px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 12px 8px 10px;
          border: 1px solid rgba(241, 237, 228, 0.22);
          border-radius: 999px;
          background: rgba(11, 11, 11, 0.78);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
          color: #f1ede4;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 9px;
          letter-spacing: 0.08em;
          text-decoration: none;
          text-transform: uppercase;
          backdrop-filter: blur(10px);
          pointer-events: auto;
        }
        .badge:hover { background: rgba(11, 11, 11, 0.92); }
        .dot {
          width: 6px;
          height: 6px;
          flex: 0 0 auto;
          border-radius: 50%;
          background: #ff5a2a;
          box-shadow: 0 0 0 3px rgba(255, 90, 42, 0.18);
        }
        .name {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 15px;
          font-style: italic;
          letter-spacing: -0.02em;
          text-transform: none;
        }
        .meta { color: rgba(241, 237, 228, 0.55); font-size: 8px; }
        @media (max-width: 640px) {
          .badge { bottom: 10px; left: 10px; gap: 7px; padding: 6px 9px; }
          .name { font-size: 13px; }
          .meta { display: none; }
        }
        @media print {
          .ghost { color: rgba(0, 0, 0, 0.08); }
        }
      </style>
      <div class="layer" aria-hidden="true">
        <div class="ghost">AbdoLabs</div>
        <a class="badge" href="/" target="_blank" rel="noopener noreferrer" aria-label="AbdoLabs — original work">
          <span class="dot"></span>
          <span class="name">AbdoLabs</span>
          <span class="meta">Original / 2026</span>
        </a>
      </div>
    `;

    document.documentElement.appendChild(host);

    const isImage = (target) =>
      target instanceof Element &&
      (target.tagName === "IMG" || Boolean(target.closest("picture")));

    document.addEventListener(
      "dragstart",
      (event) => {
        if (isImage(event.target)) event.preventDefault();
      },
      true,
    );

    document.addEventListener(
      "contextmenu",
      (event) => {
        if (isImage(event.target)) event.preventDefault();
      },
      true,
    );

    const style = document.createElement("style");
    style.textContent =
      "img{-webkit-touch-callout:none!important;user-select:none!important;-webkit-user-drag:none!important}";
    document.head.appendChild(style);

    const lockImage = (image) => {
      image.draggable = false;
      image.style.setProperty("-webkit-user-drag", "none");
      image.style.setProperty("-webkit-touch-callout", "none");
      image.style.userSelect = "none";
    };

    const lockNode = (node) => {
      if (!(node instanceof Element)) return;
      if (node.tagName === "IMG") lockImage(node);
      node.querySelectorAll?.("img").forEach(lockImage);
    };

    document.querySelectorAll("img").forEach(lockImage);
    new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) lockNode(node);
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", placeMark, { once: true });
  } else {
    placeMark();
  }
})();
