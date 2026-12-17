"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export interface DrapeColor {
  name: string;
  hex: string;
}

interface SilaDrapeLabels {
  canvasAlt: string;
  fallbackAlt: string;
  fallbackNote: string;
  loading: string;
  liveLabel: string;
  dragHint: string;
  pause: string;
  play: string;
  paletteLabel: string;
  colorLabel: string;
}

interface SilaDrapeProps {
  colors: DrapeColor[];
  labels: SilaDrapeLabels;
}

type DrapeStatus = "loading" | "ready" | "fallback";

/**
 * Real-time 3D cloth study for the Sila concept demo.
 * A hand-built parametric drape rendered with Three.js: drag to turn it,
 * pick a colourway, pause the motion. Falls back to a still image when
 * reduced motion is requested or WebGL is unavailable.
 */
export function SilaDrape({ colors, labels }: SilaDrapeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const colorHexRef = useRef(colors[0]?.hex ?? "#d8b791");
  const pausedRef = useRef(false);

  const [status, setStatus] = useState<DrapeStatus>("loading");
  const [activeColor, setActiveColor] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!container.parentElement) return;
    const host: HTMLDivElement = container;
    const stage: HTMLElement = container.parentElement;

    let disposed = false;
    let frame = 0;
    let pauseTimer = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    let geometry: import("three").BufferGeometry | null = null;
    let material: import("three").MeshPhysicalMaterial | null = null;
    let shadowMap: import("three").Texture | null = null;
    let shadowGeo: import("three").BufferGeometry | null = null;
    let shadowMat: import("three").MeshBasicMaterial | null = null;
    let resizeObserver: ResizeObserver | null = null;
    const cleanupListeners: (() => void)[] = [];

    const fallback = () => {
      if (disposed) return;
      window.setTimeout(() => {
        if (!disposed) setStatus("fallback");
      }, 0);
    };

    // Reduced-motion visitors still get the real 3D cloth, but it starts
    // paused on a still frame and only moves when they press Play or drag.
    let startsPaused = false;
    try {
      startsPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      startsPaused = false;
    }
    if (startsPaused) {
      pausedRef.current = true;
      pauseTimer = window.setTimeout(() => {
        if (!disposed) setPaused(true);
      }, 0);
    }

    async function init() {
      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        fallback();
        return;
      }
      if (disposed) return;

      let gl: import("three").WebGLRenderer;
      try {
        gl = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });
      } catch {
        fallback();
        return;
      }
      if (disposed) {
        gl.dispose();
        return;
      }

      renderer = gl;
      gl.setClearColor(0x12100e, 1);
      gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      gl.toneMapping = THREE.ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.05;
      gl.outputColorSpace = THREE.SRGBColorSpace;
      gl.domElement.setAttribute("aria-hidden", "true");
      gl.domElement.style.display = "block";
      gl.domElement.style.width = "100%";
      gl.domElement.style.height = "100%";
      host.appendChild(gl.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0.08, 7.8);

      // Warm studio lighting: soft sky, a cream key, an ember rim and a
      // cool edge so dark colourways still read in three dimensions.
      const hemi = new THREE.HemisphereLight(0xfff1dd, 0x1a130f, 0.75);
      scene.add(hemi);

      const key = new THREE.DirectionalLight(0xffe4c0, 3.2);
      key.position.set(3.4, 4.2, 5.0);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xff8b4d, 2.6);
      rim.position.set(-4.4, 0.6, 1.6);
      scene.add(rim);

      const edge = new THREE.DirectionalLight(0x9db6ff, 1.1);
      edge.position.set(-1.5, 2.6, -4.2);
      scene.add(edge);

      const low = new THREE.PointLight(0xffb072, 2.2, 14, 2);
      low.position.set(0.6, -1.7, 2.4);
      scene.add(low);

      // Soft ground shadow under the drape.
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = 256;
      shadowCanvas.height = 256;
      const context = shadowCanvas.getContext("2d");
      if (context) {
        const gradient = context.createRadialGradient(
          128,
          128,
          8,
          128,
          128,
          126,
        );
        gradient.addColorStop(0, "rgba(0, 0, 0, 0.55)");
        gradient.addColorStop(0.55, "rgba(0, 0, 0, 0.22)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 256, 256);
        shadowMap = new THREE.CanvasTexture(shadowCanvas);
        shadowGeo = new THREE.PlaneGeometry(5.2, 2.4);
        shadowMat = new THREE.MeshBasicMaterial({
          map: shadowMap,
          transparent: true,
          depthWrite: false,
        });
        const shadow = new THREE.Mesh(shadowGeo, shadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.set(0, -2.42, 0);
        scene.add(shadow);
      }

      // Parametric cloth surface.
      const compact = window.innerWidth < 720;
      const segX = compact ? 52 : 74;
      const segY = compact ? 68 : 96;
      geometry = new THREE.PlaneGeometry(1, 1, segX, segY);
      const position = geometry.attributes.position as import("three").BufferAttribute;
      const count = position.count;
      const us = new Float32Array(count);
      const tops = new Float32Array(count);
      for (let i = 0; i < count; i += 1) {
        us[i] = position.getX(i) + 0.5;
        tops[i] = position.getY(i) + 0.5;
      }

      material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorHexRef.current),
        roughness: 0.36,
        metalness: 0.04,
        sheen: 1,
        sheenRoughness: 0.38,
        sheenColor: new THREE.Color(0xffd9b0),
        clearcoat: 0.1,
        clearcoatRoughness: 0.55,
        side: THREE.DoubleSide,
      });

      const cloth = new THREE.Mesh(geometry, material);
      const group = new THREE.Group();
      group.add(cloth);
      group.rotation.set(0.04, -0.22, -0.035);
      scene.add(group);

      const HEIGHT = 4.55;
      const BASE_WIDTH = 2.72;

      const deform = (time: number) => {
        const pos = geometry!.attributes.position as import("three").BufferAttribute;
        for (let i = 0; i < count; i += 1) {
          const u = us[i];
          const top = tops[i]; // 0 at hem, 1 at shoulder
          const nx = u - 0.5;

          const width =
            BASE_WIDTH *
            (0.55 + 0.6 * Math.pow(top, 1.18) + 0.1 * Math.sin(top * Math.PI));

          const px = nx * width;
          const py = (top - 0.5) * HEIGHT;

          // Folds travelling down the cloth.
          const foldA =
            Math.sin(nx * Math.PI * 5.4 + top * 3.4 + time * 0.72) *
            (0.13 + 0.23 * top);
          const foldB =
            Math.sin(nx * Math.PI * 9.2 - top * 5.2 + time * 1.04) *
            (0.04 + 0.07 * top);
          const hem = Math.sin(nx * 8.4 + time * 1.15) * 0.11 * (1 - top);
          const pz =
            foldA +
            foldB +
            hem +
            Math.sin(top * 3.1 + 0.45) * 0.42 * top -
            Math.pow(nx, 2) * 0.9;

          // Twist the sheet around its vertical axis so it reads as a
          // volume, not a flat flag.
          const twist =
            (top - 0.25) * 0.72 + Math.sin(time * 0.34) * 0.1 + nx * 0.22;
          const cos = Math.cos(twist);
          const sin = Math.sin(twist);
          const rx = px * cos - pz * sin;
          const rz = px * sin + pz * cos;

          // Slow lateral sway + shoulder lift.
          const sway = Math.sin(time * 0.62 + top * 1.9) * 0.13 * top;
          const shoulder = Math.sin(time * 0.5 + 0.8) * 0.05 * top;

          pos.setXYZ(i, rx + sway, py + shoulder, rz);
        }
        pos.needsUpdate = true;
        geometry!.computeVertexNormals();
      };

      // Interaction state.
      let rotY = 0;
      let rotX = 0;
      let velY = 0;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let hoverX = 0;
      let hoverY = 0;
      let inView = true;
      let time = 0;
      let settleFrames = 90;

      const dom = gl.domElement;

      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        lastX = event.clientX;
        lastY = event.clientY;
        velY = 0;
        stage.classList.add("is-dragging");
        try {
          dom.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is best-effort.
        }
      };

      const onPointerMove = (event: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        settleFrames = 90;
        if (!dragging) {
          hoverX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          hoverY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
          return;
        }
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        lastX = event.clientX;
        lastY = event.clientY;
        rotY += dx * 0.0085;
        velY = dx * 0.0085;
        rotX = Math.max(-0.42, Math.min(0.42, rotX + dy * 0.004));
      };

      const endDrag = (event: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove("is-dragging");
        try {
          dom.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore if capture was already released.
        }
      };

      const onPointerLeave = () => {
        if (!dragging) {
          hoverX = 0;
          hoverY = 0;
          settleFrames = 90;
        }
      };

      dom.addEventListener("pointerdown", onPointerDown);
      stage.addEventListener("pointermove", onPointerMove);
      dom.addEventListener("pointerup", endDrag);
      dom.addEventListener("pointercancel", endDrag);
      stage.addEventListener("pointerleave", onPointerLeave);
      cleanupListeners.push(() => {
        dom.removeEventListener("pointerdown", onPointerDown);
        stage.removeEventListener("pointermove", onPointerMove);
        dom.removeEventListener("pointerup", endDrag);
        dom.removeEventListener("pointercancel", endDrag);
        stage.removeEventListener("pointerleave", onPointerLeave);
      });

      const resize = () => {
        const width = Math.max(1, host.clientWidth);
        const height = Math.max(1, host.clientHeight);
        gl.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.z = width / height < 0.82 ? 8.6 : 7.8;
        camera.updateProjectionMatrix();
      };
      resize();
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            inView = entries.some((entry) => entry.isIntersecting);
          },
          { threshold: 0.05 },
        );
        io.observe(stage);
        cleanupListeners.push(() => io.disconnect());
      }

      const targetColor = new THREE.Color(colorHexRef.current);
      let lastHex = colorHexRef.current;
      let lastTime = performance.now();
      let announced = false;

      const loop = (now: number) => {
        if (disposed) return;
        frame = window.requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!inView || document.hidden) return;

        if (pausedRef.current) {
          if (settleFrames <= 0 && !dragging) return;
          settleFrames -= 1;
        } else {
          time += dt;
        }

        if (colorHexRef.current !== lastHex) {
          lastHex = colorHexRef.current;
          targetColor.set(lastHex);
          settleFrames = 90;
        }
        material!.color.lerp(targetColor, Math.min(1, dt * 5));

        if (!dragging) {
          velY *= Math.pow(0.02, dt);
          rotY += velY;
          rotX *= Math.pow(0.25, dt);
        }

        const targetY =
          rotY + Math.sin(time * 0.32) * 0.16 + hoverX * 0.24;
        const targetX = rotX + hoverY * 0.08 + Math.sin(time * 0.4) * 0.025;
        group.rotation.y += (targetY - group.rotation.y) * Math.min(1, dt * 5);
        group.rotation.x += (targetX - group.rotation.x) * Math.min(1, dt * 5);
        group.position.y = Math.sin(time * 0.55) * 0.045;

        deform(time);
        gl.render(scene, camera);

        if (!announced) {
          announced = true;
          window.setTimeout(() => {
            if (!disposed) setStatus("ready");
          }, 0);
        }
      };

      frame = window.requestAnimationFrame(loop);
    }

    init();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(pauseTimer);
      cleanupListeners.forEach((off) => off());
      resizeObserver?.disconnect();
      stage.classList.remove("is-dragging");
      geometry?.dispose();
      material?.dispose();
      shadowMap?.dispose();
      shadowGeo?.dispose();
      shadowMat?.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentElement === host) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  const chooseColor = (index: number) => {
    colorHexRef.current = colors[index].hex;
    setActiveColor(index);
  };

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
  };

  return (
    <div className={`sil-stage sil-stage--${status}`}>
      <div
        className="sil-canvas"
        ref={containerRef}
        role="img"
        aria-label={labels.canvasAlt}
      />

      <div className="sil-fallback" aria-hidden={status !== "fallback"}>
        <Image
          src="/work/sila/fabric.jpg"
          alt={status === "fallback" ? labels.fallbackAlt : ""}
          fill
          sizes="(max-width: 900px) 92vw, 48vw"
        />
        {status === "fallback" ? (
          <span className="sil-fallback-note">{labels.fallbackNote}</span>
        ) : null}
      </div>

      {status === "loading" ? (
        <div className="sil-loading" role="status">
          <span aria-hidden="true" />
          {labels.loading}
        </div>
      ) : null}

      <div className="sil-topline">
        <span className="sil-live">
          <i aria-hidden="true" />
          {labels.liveLabel}
        </span>
        {status === "ready" ? (
          <button
            type="button"
            className="sil-pause"
            onClick={togglePause}
            aria-pressed={paused}
          >
            {paused ? labels.play : labels.pause}
          </button>
        ) : null}
      </div>

      {status === "ready" ? (
        <div className="sil-hint" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M4 12h16" />
            <path d="m7 9-3 3 3 3M17 9l3 3-3 3" />
          </svg>
          {labels.dragHint}
        </div>
      ) : null}

      {status === "ready" ? (
        <div
          className="sil-swatches"
          role="group"
          aria-label={labels.paletteLabel}
        >
          <span className="sil-swatch-name">{colors[activeColor].name}</span>
          <div className="sil-swatch-row">
            {colors.map((color, index) => (
              <button
                key={color.name}
                type="button"
                className={index === activeColor ? "is-active" : undefined}
                style={{ backgroundColor: color.hex }}
                aria-label={`${labels.colorLabel}: ${color.name}`}
                aria-pressed={index === activeColor}
                onClick={() => chooseColor(index)}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
