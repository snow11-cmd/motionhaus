"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FitCopy, FitGarment } from "@/data/sila-fit";
import { ArrowUpRight } from "./icons";
import { buildGarment } from "./sila-garments";

type FitView = "tee" | "trousers" | "set";
type FitStatus = "loading" | "ready" | "fallback";

interface SilaFitViewerProps {
  tee: FitGarment;
  trousers: FitGarment;
  labels: FitCopy["viewer"];
}

interface SpotEntry {
  id: string;
  garment: "tee" | "trousers";
  point: [number, number, number];
}

/** Perceived brightness of a hex colour (0–255). Ink colourways drop the
 * stage into the dark ember mood, everything else stays in the light studio. */
function hexLuminance(hex: string) {
  const raw = hex.replace("#", "");
  if (raw.length !== 6) return 128;
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114;
}

/**
 * Interactive 3D fit room for the Sila concept demo.
 * Two hand-built garments (T-shirt + relaxed trousers) on a slow turntable:
 * drag to turn, zoom, flip front/back, switch colourways, inspect details
 * and read measurements. Falls back to a still when WebGL is unavailable.
 */
export function SilaFitViewer({ tee, trousers, labels }: SilaFitViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const viewRef = useRef<FitView>("tee");
  const pausedRef = useRef(false);
  const teeColorRef = useRef(tee.colors[tee.defaultColor]?.hex ?? "#edeae3");
  const trouserColorRef = useRef(
    trousers.colors[trousers.defaultColor]?.hex ?? "#dcd3c2",
  );
  const rotYRef = useRef(0);
  const rotXRef = useRef(0.04);
  const zoomRef = useRef(1);
  const resetTickRef = useRef(0);

  const [status, setStatus] = useState<FitStatus>("loading");
  const [view, setView] = useState<FitView>("tee");
  const [teeColor, setTeeColor] = useState(tee.defaultColor);
  const [trouserColor, setTrouserColor] = useState(trousers.defaultColor);
  const [paused, setPaused] = useState(false);
  const [activeSpot, setActiveSpot] = useState<string | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const stage = host.parentElement;
    if (!stage) return;
    const hostEl: HTMLDivElement = host;
    const stageEl: HTMLElement = stage;

    let disposed = false;
    let frame = 0;
    let readyTimer = 0;
    let renderer: import("three").WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let envTexture: import("three").Texture | null = null;
    const disposables: { dispose: () => void }[] = [];
    const cleanupListeners: (() => void)[] = [];

    const fallback = () => {
      if (disposed) return;
      window.setTimeout(() => {
        if (!disposed) setStatus("fallback");
      }, 0);
    };

    let startsPaused = false;
    try {
      startsPaused = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
    } catch {
      startsPaused = false;
    }
    if (startsPaused) {
      pausedRef.current = true;
      window.setTimeout(() => {
        if (!disposed) setPaused(true);
      }, 0);
    }

    const spots: SpotEntry[] = [
      ...tee.hotspots.map((spot) => ({
        id: spot.id,
        garment: "tee" as const,
        point: spot.point,
      })),
      ...trousers.hotspots.map((spot) => ({
        id: spot.id,
        garment: "trousers" as const,
        point: spot.point,
      })),
    ];

    async function init() {
      let THREE: typeof import("three");
      let RoomEnvironment: typeof import("three/examples/jsm/environments/RoomEnvironment.js").RoomEnvironment;
      let GLTFLoader: typeof import("three/examples/jsm/loaders/GLTFLoader.js").GLTFLoader;
      try {
        [THREE, { RoomEnvironment }, { GLTFLoader }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
        ]);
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
      gl.setClearColor(0xbfbcb2, 1);
      gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      gl.toneMapping = THREE.ACESFilmicToneMapping;
      gl.toneMappingExposure = 0.96;
      gl.outputColorSpace = THREE.SRGBColorSpace;
      gl.shadowMap.enabled = true;
      gl.shadowMap.type = THREE.PCFSoftShadowMap;
      gl.domElement.setAttribute("aria-hidden", "true");
      gl.domElement.style.display = "block";
      gl.domElement.style.width = "100%";
      gl.domElement.style.height = "100%";
      hostEl.appendChild(gl.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xbfbcb2);

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0.35, 8.4);
      camera.lookAt(0, 0.05, 0);

      // Neutral studio IBL — no warm cast, so the colourways read true.
      const pmrem = new THREE.PMREMGenerator(gl);
      const room = new RoomEnvironment();
      envTexture = pmrem.fromScene(room, 0.04).texture;
      scene.environment = envTexture;
      scene.environmentIntensity = 0.55;
      pmrem.dispose();
      disposables.push(envTexture);

      const hemi = new THREE.HemisphereLight(0xffffff, 0xd8d4ca, 0.55);
      scene.add(hemi);

      const key = new THREE.DirectionalLight(0xfff8ee, 2.1);
      key.position.set(3.2, 4.4, 4.6);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 16;
      key.shadow.camera.left = -4;
      key.shadow.camera.right = 4;
      key.shadow.camera.top = 4;
      key.shadow.camera.bottom = -4;
      key.shadow.bias = -0.0006;
      key.shadow.radius = 4;
      scene.add(key);

      const fill = new THREE.DirectionalLight(0xdfe7ff, 0.85);
      fill.position.set(-4.2, 2.2, 3.2);
      scene.add(fill);

      const rim = new THREE.DirectionalLight(0xffffff, 1.1);
      rim.position.set(-1.4, 3.0, -4.4);
      scene.add(rim);

      // Seamless studio sweep: floor curving into the back wall, catching
      // real cast shadows like a product-photography cyclorama.
      const bgCanvas = document.createElement("canvas");
      bgCanvas.width = 16;
      bgCanvas.height = 512;
      const bgContext = bgCanvas.getContext("2d");
      if (bgContext) {
        const bgGradient = bgContext.createLinearGradient(0, 0, 0, 512);
        bgGradient.addColorStop(0, "#eae8e2");
        bgGradient.addColorStop(0.55, "#d0cdc4");
        bgGradient.addColorStop(1, "#b4b1a7");
        bgContext.fillStyle = bgGradient;
        bgContext.fillRect(0, 0, 16, 512);
      }
      const bgTexture = new THREE.CanvasTexture(bgCanvas);
      bgTexture.colorSpace = THREE.SRGBColorSpace;
      scene.background = bgTexture;
      disposables.push(bgTexture);

      const sweepProfile: Array<[number, number]> = [
        [7, -2.05],
        [1, -2.05],
        [-1, -2.05],
      ];
      for (let i = 1; i <= 8; i += 1) {
        const angle = (i / 8) * (Math.PI / 2);
        sweepProfile.push([
          -1 - 1.4 * Math.sin(angle),
          -2.05 + 1.4 * (1 - Math.cos(angle)),
        ]);
      }
      sweepProfile.push([-2.4, 0.6], [-2.4, 4]);
      const sweepPositions: number[] = [];
      const sweepIndices: number[] = [];
      sweepProfile.forEach(([z, y]) => {
        sweepPositions.push(-8, y, z, 8, y, z);
      });
      for (let row = 0; row < sweepProfile.length - 1; row += 1) {
        const a = row * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        sweepIndices.push(a, c, b, b, c, d);
      }
      const sweepGeo = new THREE.BufferGeometry();
      sweepGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(sweepPositions, 3),
      );
      sweepGeo.setIndex(sweepIndices);
      sweepGeo.computeVertexNormals();
      const sweepMat = new THREE.MeshStandardMaterial({
        color: 0xd8d5cc,
        roughness: 0.97,
        metalness: 0,
        side: THREE.DoubleSide,
      });
      const sweep = new THREE.Mesh(sweepGeo, sweepMat);
      sweep.receiveShadow = true;
      scene.add(sweep);
      disposables.push(sweepGeo, sweepMat);

      // Giant ghost wordmark printed on the studio wall behind the garment —
      // the editorial backdrop from fashion lookbooks, occluded by the cloth.
      const ghostCanvas = document.createElement("canvas");
      ghostCanvas.width = 2048;
      ghostCanvas.height = 512;
      const ghostContext = ghostCanvas.getContext("2d");
      if (ghostContext) {
        ghostContext.fillStyle = "#ffffff";
        ghostContext.textAlign = "center";
        ghostContext.textBaseline = "middle";
        ghostContext.font =
          '800 190px "Arial Black", "Helvetica Neue", Arial, sans-serif';
        for (const x of [170, 810, 1450, 2090]) {
          ghostContext.fillText("SILA", x, 130);
        }
        for (const x of [-150, 490, 1130, 1770, 2410]) {
          ghostContext.fillText("SILA", x, 384);
        }
      }
      const ghostTex = new THREE.CanvasTexture(ghostCanvas);
      ghostTex.colorSpace = THREE.SRGBColorSpace;
      ghostTex.anisotropy = 4;
      const ghostMat = new THREE.MeshBasicMaterial({
        map: ghostTex,
        color: 0x6f695c,
        transparent: true,
        opacity: 0.17,
        depthWrite: false,
        toneMapped: false,
      });
      const ghostGeo = new THREE.PlaneGeometry(12, 3);
      const ghostPlane = new THREE.Mesh(ghostGeo, ghostMat);
      ghostPlane.position.set(0, 1.78, -2.36);
      scene.add(ghostPlane);
      disposables.push(ghostTex, ghostMat, ghostGeo);

      // Ember backlight that blooms behind the garment in the dark mood.
      const glowCanvas = document.createElement("canvas");
      glowCanvas.width = 512;
      glowCanvas.height = 512;
      const glowContext = glowCanvas.getContext("2d");
      if (glowContext) {
        const glowGradient = glowContext.createRadialGradient(
          256,
          256,
          8,
          256,
          256,
          256,
        );
        glowGradient.addColorStop(0, "rgba(255,255,255,0.95)");
        glowGradient.addColorStop(0.36, "rgba(255,255,255,0.4)");
        glowGradient.addColorStop(0.7, "rgba(255,255,255,0.1)");
        glowGradient.addColorStop(1, "rgba(255,255,255,0)");
        glowContext.fillStyle = glowGradient;
        glowContext.fillRect(0, 0, 512, 512);
      }
      const glowTex = new THREE.CanvasTexture(glowCanvas);
      glowTex.colorSpace = THREE.SRGBColorSpace;
      const glowMat = new THREE.MeshBasicMaterial({
        map: glowTex,
        color: 0xff4d2e,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      });
      const glowGeo = new THREE.PlaneGeometry(11, 6);
      const glowPlane = new THREE.Mesh(glowGeo, glowMat);
      glowPlane.position.set(0, 1.5, -2.38);
      scene.add(glowPlane);
      disposables.push(glowTex, glowMat, glowGeo);

      // Two stage moods: neutral daylight studio and an ember-red night set.
      const mood = {
        light: {
          sweep: new THREE.Color(0xd8d5cc),
          hemiSky: new THREE.Color(0xffffff),
          hemiGround: new THREE.Color(0xd8d4ca),
          hemiInt: 0.55,
          keyColor: new THREE.Color(0xfff8ee),
          keyInt: 2.1,
          fillColor: new THREE.Color(0xdfe7ff),
          fillInt: 0.85,
          rimColor: new THREE.Color(0xffffff),
          rimInt: 1.1,
          ghostColor: new THREE.Color(0x6f695c),
          ghostOpacity: 0.17,
          glowOpacity: 0,
          exposure: 0.96,
        },
        dark: {
          sweep: new THREE.Color(0x3a0c12),
          hemiSky: new THREE.Color(0xffc2b0),
          hemiGround: new THREE.Color(0x1c0507),
          hemiInt: 0.32,
          keyColor: new THREE.Color(0xffc9b4),
          keyInt: 1.55,
          fillColor: new THREE.Color(0xff4a30),
          fillInt: 0.8,
          rimColor: new THREE.Color(0xff7350),
          rimInt: 2.5,
          ghostColor: new THREE.Color(0xff9a80),
          ghostOpacity: 0.16,
          glowOpacity: 0.55,
          exposure: 1.03,
        },
      };

      // Procedural cloth bump: woven threads, soft drape streaks, speckle.
      const fabricCanvas = document.createElement("canvas");
      fabricCanvas.width = 256;
      fabricCanvas.height = 256;
      const fabricContext = fabricCanvas.getContext("2d");
      if (fabricContext) {
        fabricContext.fillStyle = "#808080";
        fabricContext.fillRect(0, 0, 256, 256);
        for (let y = 0; y < 256; y += 2) {
          fabricContext.fillStyle =
            y % 4 === 0 ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
          fabricContext.fillRect(0, y, 256, 1);
        }
        for (let x = 0; x < 256; x += 2) {
          fabricContext.fillStyle =
            x % 4 === 0 ? "rgba(0,0,0,0.09)" : "rgba(255,255,255,0.09)";
          fabricContext.fillRect(x, 0, 1, 256);
        }
        for (let i = 0; i < 26; i += 1) {
          const streakX = Math.random() * 256;
          const streakW = 3 + Math.random() * 10;
          const streak = fabricContext.createLinearGradient(
            streakX,
            0,
            streakX + streakW,
            0,
          );
          streak.addColorStop(0, "rgba(0,0,0,0)");
          streak.addColorStop(
            0.5,
            i % 2 === 0 ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)",
          );
          streak.addColorStop(1, "rgba(0,0,0,0)");
          fabricContext.fillStyle = streak;
          fabricContext.fillRect(streakX, 0, streakW, 256);
        }
        for (let i = 0; i < 2600; i += 1) {
          fabricContext.fillStyle =
            Math.random() > 0.5
              ? "rgba(255,255,255,0.06)"
              : "rgba(0,0,0,0.06)";
          fabricContext.fillRect(
            Math.random() * 256,
            Math.random() * 256,
            1.5,
            1.5,
          );
        }
      }
      const fabricBump = new THREE.CanvasTexture(fabricCanvas);
      fabricBump.wrapS = THREE.RepeatWrapping;
      fabricBump.wrapT = THREE.RepeatWrapping;
      fabricBump.repeat.set(10, 5);
      fabricBump.anisotropy = 4;
      disposables.push(fabricBump);

      // Near-white woven colour map: subtle tone variation in the cloth.
      const clothCanvas = document.createElement("canvas");
      clothCanvas.width = 256;
      clothCanvas.height = 256;
      const clothContext = clothCanvas.getContext("2d");
      if (clothContext) {
        clothContext.fillStyle = "#f5f5f2";
        clothContext.fillRect(0, 0, 256, 256);
        for (let y = 0; y < 256; y += 2) {
          clothContext.fillStyle =
            y % 4 === 0 ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.06)";
          clothContext.fillRect(0, y, 256, 1);
        }
        for (let i = 0; i < 30; i += 1) {
          const streakX = Math.random() * 256;
          const streakW = 4 + Math.random() * 12;
          const streak = clothContext.createLinearGradient(
            streakX,
            0,
            streakX + streakW,
            0,
          );
          streak.addColorStop(0, "rgba(0,0,0,0)");
          streak.addColorStop(
            0.5,
            i % 2 === 0 ? "rgba(60,60,60,0.035)" : "rgba(255,255,255,0.05)",
          );
          streak.addColorStop(1, "rgba(0,0,0,0)");
          clothContext.fillStyle = streak;
          clothContext.fillRect(streakX, 0, streakW, 256);
        }
      }
      const clothMap = new THREE.CanvasTexture(clothCanvas);
      clothMap.wrapS = THREE.RepeatWrapping;
      clothMap.wrapT = THREE.RepeatWrapping;
      clothMap.repeat.set(4, 2);
      clothMap.anisotropy = 4;
      clothMap.colorSpace = THREE.SRGBColorSpace;
      disposables.push(clothMap);

      const fabricMaterial = (
        hex: string,
        roughness: number,
        sheen: number,
      ) =>
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(hex),
          roughness,
          metalness: 0,
          sheen,
          sheenRoughness: 0.55,
          sheenColor: new THREE.Color(hex),
          map: clothMap,
          bumpMap: fabricBump,
          bumpScale: 0.5,
          side: THREE.DoubleSide,
        });

      const trimColor = (hex: string) =>
        new THREE.Color(hex).multiplyScalar(0.78);

      const teeFabric = fabricMaterial(teeColorRef.current, 0.72, 0.4);
      const teeTrim = new THREE.MeshStandardMaterial({
        color: trimColor(teeColorRef.current),
        roughness: 0.8,
        metalness: 0,
        bumpMap: fabricBump,
        bumpScale: 0.35,
      });
      const trouserFabric = fabricMaterial(trouserColorRef.current, 0.8, 0.3);
      const trouserTrim = new THREE.MeshStandardMaterial({
        color: trimColor(trouserColorRef.current),
        roughness: 0.86,
        metalness: 0,
        bumpMap: fabricBump,
        bumpScale: 0.35,
      });

      // Real-fabric photo texture for the procedural fallback garments: woven
      // cotton cropped from a garment photograph (seamless mirror tile), so
      // each colourway reads true over real cloth grain.
      const fabricLoader = new THREE.TextureLoader();
      fabricLoader.load(
        "/sila-fit/fabric-color.png",
        (tex) => {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(3, 2);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 4;
          teeFabric.map = tex;
          trouserFabric.map = tex;
          teeFabric.needsUpdate = true;
          trouserFabric.needsUpdate = true;
          disposables.push(tex);
        },
        undefined,
        () => undefined,
      );
      fabricLoader.load(
        "/sila-fit/fabric-bump.png",
        (tex) => {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(8, 5);
          tex.anisotropy = 4;
          for (const mat of [teeFabric, trouserFabric, teeTrim, trouserTrim]) {
            mat.bumpMap = tex;
            mat.needsUpdate = true;
          }
          disposables.push(tex);
        },
        undefined,
        () => undefined,
      );

      const teeGroup = buildGarment(THREE, "tee", teeFabric, teeTrim);
      const trouserGroup = buildGarment(
        THREE,
        "trousers",
        trouserFabric,
        trouserTrim,
      );
      const turntable = new THREE.Group();
      turntable.add(teeGroup, trouserGroup);
      scene.add(turntable);

      for (const group of [teeGroup, trouserGroup]) {
        group.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            disposables.push(child.geometry);
          }
        });
      }
      disposables.push(teeFabric, teeTrim, trouserFabric, trouserTrim);

      // Anchors for the numbered detail markers.
      const anchors: { id: string; garment: "tee" | "trousers"; object: import("three").Object3D; point: [number, number, number] }[] = [];
      for (const spot of spots) {
        const anchor = new THREE.Object3D();
        anchor.position.set(...spot.point);
        (spot.garment === "tee" ? teeGroup : trouserGroup).add(anchor);
        anchors.push({ id: spot.id, garment: spot.garment, object: anchor, point: spot.point });
      }

      let glbTeeWrap: import("three").Group | null = null;
      let glbTrouserWrap: import("three").Group | null = null;
      let glbTeeLoaded = false;
      let glbTrouserLoaded = false;
      const glbTeeMats: import("three").MeshStandardMaterial[] = [];
      const glbTrouserMats: import("three").MeshStandardMaterial[] = [];
      // View staging.
      const teeHome = new THREE.Vector3(0, 0.16, 0);
      const trouserHome = new THREE.Vector3(0, -0.08, 0);
      const teeSet = new THREE.Vector3(-0.92, 0.42, 0.32);
      const trouserSet = new THREE.Vector3(0.92, 0.12, -0.28);
      const lookTarget = new THREE.Vector3(0, 0.08, 0);

      const applyView = (mode: FitView) => {
        const set = mode === "set";
        teeGroup.visible = mode !== "trousers" && !glbTeeLoaded;
        trouserGroup.visible = mode !== "tee" && !glbTrouserLoaded;
        teeGroup.position.copy(set ? teeSet : teeHome);
        trouserGroup.position.copy(set ? trouserSet : trouserHome);
        teeGroup.scale.setScalar(set ? 0.78 : 1);
        trouserGroup.scale.setScalar(set ? 0.84 : 1);
        if (glbTeeWrap) {
          glbTeeWrap.visible = glbTeeLoaded && mode !== "trousers";
          glbTeeWrap.position.copy(teeGroup.position);
          glbTeeWrap.scale.copy(teeGroup.scale);
        }
        if (glbTrouserWrap) {
          glbTrouserWrap.visible = glbTrouserLoaded && mode !== "tee";
          glbTrouserWrap.position.copy(trouserGroup.position);
          glbTrouserWrap.scale.copy(trouserGroup.scale);
        }
        lookTarget.set(0, mode === "trousers" ? -0.06 : set ? 0.2 : 0.1, 0);
      };
      applyView("tee");

      // Photoreal scanned garments (CC0 GLBs). The scans arrive as watertight
      // meshes with baked textures: the trousers are sealed shut and the tee's
      // lining goes unshaded. We re-open them into real cloth shells — caps
      // removed, lining added, interior sunk into shadow — and tint a neutral
      // weave so every colourway reads true instead of the noisy scan maps.
      const weaveCanvas = document.createElement("canvas");
      weaveCanvas.width = 256;
      weaveCanvas.height = 256;
      const weaveCtx = weaveCanvas.getContext("2d");
      if (weaveCtx) {
        weaveCtx.fillStyle = "#fbfaf7";
        weaveCtx.fillRect(0, 0, 256, 256);
        for (let y = 0; y < 256; y += 2) {
          weaveCtx.fillStyle =
            y % 4 === 0 ? "rgba(48,38,28,0.04)" : "rgba(255,255,255,0.045)";
          weaveCtx.fillRect(0, y, 256, 1);
        }
        for (let x = 0; x < 256; x += 2) {
          weaveCtx.fillStyle =
            x % 4 === 0 ? "rgba(48,38,28,0.032)" : "rgba(255,255,255,0.04)";
          weaveCtx.fillRect(x, 0, 1, 256);
        }
        let seed = 48271;
        const rnd = () => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        for (let i = 0; i < 170; i += 1) {
          const px = rnd() * 256;
          const py = rnd() * 256;
          const len = 5 + rnd() * 24;
          weaveCtx.fillStyle =
            rnd() > 0.45
              ? "rgba(92,78,62,0.055)"
              : "rgba(255,255,255,0.085)";
          if (i % 2 === 0) weaveCtx.fillRect(px, py, len, 1);
          else weaveCtx.fillRect(px, py, 1, len);
        }
        for (let i = 0; i < 14; i += 1) {
          const px = rnd() * 256;
          const py = rnd() * 256;
          const w = 6 + rnd() * 10;
          const streak = weaveCtx.createLinearGradient(px, 0, px + w, 0);
          streak.addColorStop(0, "rgba(0,0,0,0)");
          streak.addColorStop(0.5, "rgba(110,96,78,0.045)");
          streak.addColorStop(1, "rgba(0,0,0,0)");
          weaveCtx.fillStyle = streak;
          weaveCtx.fillRect(px, py, w, 12 + rnd() * 24);
        }
      }
      const weaveTex = new THREE.CanvasTexture(weaveCanvas);
      weaveTex.wrapS = THREE.RepeatWrapping;
      weaveTex.wrapT = THREE.RepeatWrapping;
      weaveTex.repeat.set(5, 5);
      weaveTex.colorSpace = THREE.SRGBColorSpace;
      weaveTex.anisotropy = 4;
      disposables.push(weaveTex);

      const glbTeeInner = new THREE.MeshStandardMaterial({
        color: 0x1c1c1f,
        roughness: 1,
        metalness: 0,
        map: weaveTex,
      });
      const glbTrouserInner = new THREE.MeshStandardMaterial({
        color: 0x1c1c1f,
        roughness: 1,
        metalness: 0,
        map: weaveTex,
      });
      disposables.push(glbTeeInner, glbTrouserInner);

      const applyGlbTint = (key: "tee" | "trousers") => {
        const hex = key === "tee" ? teeColorRef.current : trouserColorRef.current;
        for (const mat of key === "tee" ? glbTeeMats : glbTrouserMats) {
          mat.color.set(hex);
        }
        (key === "tee" ? glbTeeInner : glbTrouserInner).color
          .set(hex)
          .multiplyScalar(0.16);
      };

      const normalizeGlb = (obj: import("three").Object3D, targetH: number) => {
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const centre = box.getCenter(new THREE.Vector3());
        const s = targetH / Math.max(0.001, size.y);
        obj.scale.setScalar(s);
        obj.position.set(-centre.x * s, -centre.y * s, -centre.z * s);
        const wrap = new THREE.Group();
        wrap.add(obj);
        return wrap;
      };

      // Scanned materials keep only the cloth silhouette; their maps are
      // replaced with the neutral weave so the chosen hex stays accurate.
      const configureOuterMaterial = (
        m: import("three").MeshStandardMaterial,
        isTee: boolean,
      ) => {
        m.color.set(0xffffff);
        m.map = weaveTex;
        m.normalMap = null;
        m.roughnessMap = null;
        m.metalnessMap = null;
        m.aoMap = null;
        m.emissiveMap = null;
        m.metalness = 0;
        m.roughness = isTee ? 0.86 : 0.9;
        m.envMapIntensity = 0.55;
        m.side = THREE.FrontSide;
        m.needsUpdate = true;
      };

      // The tee is already a double-walled shell: split its walls so the
      // outward cloth keeps the colourway and the lining falls into shadow.
      const splitTeeShell = (geom: import("three").BufferGeometry) => {
        const posAttr = geom.getAttribute("position");
        const norAttr = geom.getAttribute("normal");
        if (!posAttr || !norAttr) return false;
        const src = geom.index
          ? Array.from(geom.index.array)
          : Array.from({ length: posAttr.count }, (_, i) => i);
        const outerIdx: number[] = [];
        const innerIdx: number[] = [];
        for (let i = 0; i + 2 < src.length; i += 3) {
          const a = src[i];
          const b = src[i + 1];
          const c = src[i + 2];
          const cx = (posAttr.getX(a) + posAttr.getX(b) + posAttr.getX(c)) / 3;
          const cy = (posAttr.getY(a) + posAttr.getY(b) + posAttr.getY(c)) / 3;
          const cz = (posAttr.getZ(a) + posAttr.getZ(b) + posAttr.getZ(c)) / 3;
          const nx = (norAttr.getX(a) + norAttr.getX(b) + norAttr.getX(c)) / 3;
          const ny = (norAttr.getY(a) + norAttr.getY(b) + norAttr.getY(c)) / 3;
          const nz = (norAttr.getZ(a) + norAttr.getZ(b) + norAttr.getZ(c)) / 3;
          const radial =
            Math.abs(cx) > 0.52
              ? ny * (cy - 0.28) + nz * cz
              : nx * cx + nz * cz;
          if (radial < 0) innerIdx.push(a, b, c);
          else outerIdx.push(a, b, c);
        }
        if (!outerIdx.length || !innerIdx.length) return false;
        geom.setIndex([...outerIdx, ...innerIdx]);
        geom.clearGroups();
        geom.addGroup(0, outerIdx.length, 0);
        geom.addGroup(outerIdx.length, innerIdx.length, 1);
        return true;
      };

      // The trousers scan is a sealed single wall (flat caps across the waist
      // and both hems, which made it read like a statue). Cut the caps away,
      // mirror the cloth into a lining set inward, and bridge the openings
      // with a hem rim so the garment is genuinely hollow.
      const buildTrouserShell = (
        geom: import("three").BufferGeometry,
        thickness: number,
      ) => {
        const posAttr = geom.getAttribute("position");
        const norAttr = geom.getAttribute("normal");
        const uvAttr = geom.getAttribute("uv");
        if (!posAttr || !norAttr || !uvAttr) return null;
        const src = geom.index
          ? Array.from(geom.index.array)
          : Array.from({ length: posAttr.count }, (_, i) => i);
        const kept: [number, number, number][] = [];
        for (let i = 0; i + 2 < src.length; i += 3) {
          const a = src[i];
          const b = src[i + 1];
          const c = src[i + 2];
          const ax = posAttr.getX(a);
          const ay = posAttr.getY(a);
          const az = posAttr.getZ(a);
          const bx = posAttr.getX(b);
          const by = posAttr.getY(b);
          const bz = posAttr.getZ(b);
          const cx = posAttr.getX(c);
          const cy = posAttr.getY(c);
          const cz = posAttr.getZ(c);
          const my = (ay + by + cy) / 3;
          const e1x = bx - ax;
          const e1y = by - ay;
          const e1z = bz - az;
          const e2x = cx - ax;
          const e2y = cy - ay;
          const e2z = cz - az;
          let fnx = e1y * e2z - e1z * e2y;
          let fny = e1z * e2x - e1x * e2z;
          let fnz = e1x * e2y - e1y * e2x;
          const vnx = norAttr.getX(a) + norAttr.getX(b) + norAttr.getX(c);
          const vny = norAttr.getY(a) + norAttr.getY(b) + norAttr.getY(c);
          const vnz = norAttr.getZ(a) + norAttr.getZ(b) + norAttr.getZ(c);
          if (fnx * vnx + fny * vny + fnz * vnz < 0) {
            fnx = -fnx;
            fny = -fny;
            fnz = -fnz;
          }
          const fl = Math.hypot(fnx, fny, fnz) || 1;
          const ny = fny / fl;
          const cap = (my > 0.925 && ny > 0.4) || (my < -0.925 && ny < -0.4);
          if (!cap) kept.push([a, b, c]);
        }
        if (!kept.length) return null;

        const outPos: number[] = [];
        const outNor: number[] = [];
        const outUv: number[] = [];
        const inPos: number[] = [];
        const inNor: number[] = [];
        const inUv: number[] = [];
        for (const [a, b, c] of kept) {
          for (const vi of [a, b, c]) {
            outPos.push(posAttr.getX(vi), posAttr.getY(vi), posAttr.getZ(vi));
            outNor.push(norAttr.getX(vi), norAttr.getY(vi), norAttr.getZ(vi));
            outUv.push(uvAttr.getX(vi), uvAttr.getY(vi));
          }
          for (const vi of [a, c, b]) {
            const px = posAttr.getX(vi);
            const py = posAttr.getY(vi);
            const pz = posAttr.getZ(vi);
            const nx = norAttr.getX(vi);
            const ny = norAttr.getY(vi);
            const nz = norAttr.getZ(vi);
            inPos.push(
              px - nx * thickness,
              py - ny * thickness,
              pz - nz * thickness,
            );
            inNor.push(-nx, -ny, -nz);
            inUv.push(uvAttr.getX(vi), uvAttr.getY(vi));
          }
        }

        // Weld by position (the scan splits vertices along UV seams) to find
        // the three opening loops left behind by the removed caps.
        const weldIds = new Int32Array(posAttr.count);
        const weldMap = new Map<string, number>();
        let weldCount = 0;
        for (let i = 0; i < posAttr.count; i += 1) {
          const key = `${Math.round(posAttr.getX(i) * 1e4)}_${Math.round(
            posAttr.getY(i) * 1e4,
          )}_${Math.round(posAttr.getZ(i) * 1e4)}`;
          let id = weldMap.get(key);
          if (id === undefined) {
            id = weldCount;
            weldCount += 1;
            weldMap.set(key, id);
          }
          weldIds[i] = id;
        }
        const edgeInfo = new Map<
          string,
          { count: number; a: number; b: number }
        >();
        for (const [a, b, c] of kept) {
          const pairs: [number, number][] = [
            [a, b],
            [b, c],
            [c, a],
          ];
          for (const [u, v] of pairs) {
            const wu = weldIds[u];
            const wv = weldIds[v];
            const key = wu < wv ? `${wu}_${wv}` : `${wv}_${wu}`;
            const found = edgeInfo.get(key);
            if (found) found.count += 1;
            else edgeInfo.set(key, { count: 1, a: u, b: v });
          }
        }

        const innerPoint = (vi: number): [number, number, number] => [
          posAttr.getX(vi) - norAttr.getX(vi) * thickness,
          posAttr.getY(vi) - norAttr.getY(vi) * thickness,
          posAttr.getZ(vi) - norAttr.getZ(vi) * thickness,
        ];
        const rimPos: number[] = [];
        const rimNor: number[] = [];
        const rimUv: number[] = [];
        for (const edge of edgeInfo.values()) {
          if (edge.count !== 1) continue;
          const { a, b } = edge;
          const pa: [number, number, number] = [
            posAttr.getX(a),
            posAttr.getY(a),
            posAttr.getZ(a),
          ];
          const pb: [number, number, number] = [
            posAttr.getX(b),
            posAttr.getY(b),
            posAttr.getZ(b),
          ];
          const ia = innerPoint(a);
          const ib = innerPoint(b);
          const ua: [number, number] = [uvAttr.getX(a), uvAttr.getY(a)];
          const ub: [number, number] = [uvAttr.getX(b), uvAttr.getY(b)];
          const desiredY = (pa[1] + pb[1]) / 2 > 0 ? 1 : -1;
          const tris: { p: [number, number, number]; uv: [number, number] }[][] =
            [
              [
                { p: pb, uv: ub },
                { p: pa, uv: ua },
                { p: ia, uv: ua },
              ],
              [
                { p: pb, uv: ub },
                { p: ia, uv: ua },
                { p: ib, uv: ub },
              ],
            ];
          for (const tri of tris) {
            let verts = tri;
            const q0 = verts[0].p;
            const q1 = verts[1].p;
            const q2 = verts[2].p;
            const e1x = q1[0] - q0[0];
            const e1y = q1[1] - q0[1];
            const e1z = q1[2] - q0[2];
            const e2x = q2[0] - q0[0];
            const e2y = q2[1] - q0[1];
            const e2z = q2[2] - q0[2];
            let nx = e1y * e2z - e1z * e2y;
            let ny = e1z * e2x - e1x * e2z;
            let nz = e1x * e2y - e1y * e2x;
            const nl = Math.hypot(nx, ny, nz) || 1;
            nx /= nl;
            ny /= nl;
            nz /= nl;
            if (ny * desiredY < 0) {
              verts = [verts[0], verts[2], verts[1]];
              nx = -nx;
              ny = -ny;
              nz = -nz;
            }
            for (const v of verts) {
              rimPos.push(v.p[0], v.p[1], v.p[2]);
              rimNor.push(nx, ny, nz);
              rimUv.push(v.uv[0], v.uv[1]);
            }
          }
        }

        const shell = new THREE.BufferGeometry();
        shell.setAttribute(
          "position",
          new THREE.Float32BufferAttribute([...outPos, ...inPos, ...rimPos], 3),
        );
        shell.setAttribute(
          "normal",
          new THREE.Float32BufferAttribute([...outNor, ...inNor, ...rimNor], 3),
        );
        shell.setAttribute(
          "uv",
          new THREE.Float32BufferAttribute([...outUv, ...inUv, ...rimUv], 2),
        );
        const outerCount = outPos.length / 3;
        const innerCount = inPos.length / 3;
        const rimCount = rimPos.length / 3;
        shell.addGroup(0, outerCount, 0);
        shell.addGroup(outerCount, innerCount, 1);
        shell.addGroup(outerCount + innerCount, rimCount, 0);
        shell.computeBoundingBox();
        shell.computeBoundingSphere();
        return shell;
      };

      const swapInGlb = (
        key: "tee" | "trousers",
        obj: import("three").Object3D,
      ) => {
        const isTee = key === "tee";
        const wrap = normalizeGlb(obj, isTee ? 2.35 : 3.44);
        wrap.visible = false;
        turntable.add(wrap);
        const mats: import("three").MeshStandardMaterial[] = [];
        const innerMat = isTee ? glbTeeInner : glbTrouserInner;
        obj.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          child.castShadow = true;
          child.receiveShadow = true;
          const source = child.material;
          if (!(source instanceof THREE.MeshStandardMaterial)) return;
          if (!mats.includes(source)) mats.push(source);
          configureOuterMaterial(source, isTee);
          const geom = child.geometry as import("three").BufferGeometry;
          if (isTee) {
            if (splitTeeShell(geom)) child.material = [source, innerMat];
          } else {
            const shell = buildTrouserShell(geom, 0.018);
            if (shell) {
              geom.dispose();
              child.geometry = shell;
              child.material = [source, innerMat];
              disposables.push(shell);
            }
          }
        });
        disposables.push(...mats);
        if (isTee) {
          glbTeeWrap = wrap;
          glbTeeLoaded = true;
          glbTeeMats.push(...mats);
          teeGroup.visible = false;
        } else {
          glbTrouserWrap = wrap;
          glbTrouserLoaded = true;
          glbTrouserMats.push(...mats);
          trouserGroup.visible = false;
        }
        for (const anchor of anchors) {
          if (anchor.garment !== key) continue;
          anchor.object.removeFromParent();
          anchor.object.position.set(
            anchor.point[0] * 0.72,
            anchor.point[1],
            anchor.point[2] * 0.85,
          );
          wrap.add(anchor.object);
        }
        applyGlbTint(key);
        applyView(viewRef.current);
      };
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(
        "/sila-fit/tee.glb",
        (gltf) => {
          if (!disposed) swapInGlb("tee", gltf.scene);
        },
        undefined,
        () => undefined,
      );
      gltfLoader.load(
        "/sila-fit/trousers.glb",
        (gltf) => {
          if (!disposed) swapInGlb("trousers", gltf.scene);
        },
        undefined,
        () => undefined,
      );

      // Interaction state.
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let lastMoveAt = 0;
      let spinVelocity = 0;
      let inView = true;
      let time = 0;
      let lastTime = performance.now();
      let announced = false;
      let lastTeeHex = teeColorRef.current;
      let lastTrouserHex = trouserColorRef.current;
      let moodMix = 0;
      const teeTarget = new THREE.Color(teeColorRef.current);
      const trouserTarget = new THREE.Color(trouserColorRef.current);
      const teeTrimTarget = trimColor(teeColorRef.current);
      const trouserTrimTarget = trimColor(trouserColorRef.current);
      const spotVector = new THREE.Vector3();
      const centerVector = new THREE.Vector3();
      const toCamera = new THREE.Vector3();

      const dom = gl.domElement;

      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        spinVelocity = 0;
        lastX = event.clientX;
        lastY = event.clientY;
        lastMoveAt = performance.now();
        stageEl.classList.add("is-dragging");
        try {
          dom.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is best-effort.
        }
      };

      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return;
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        lastX = event.clientX;
        lastY = event.clientY;
        const now = performance.now();
        const elapsed = Math.max(8, now - lastMoveAt) / 1000;
        lastMoveAt = now;
        const step = dx * 0.0105;
        rotYRef.current += step;
        spinVelocity = Math.max(-7, Math.min(7, step / elapsed));
        rotXRef.current = Math.max(
          -0.42,
          Math.min(0.5, rotXRef.current + dy * 0.0045),
        );
      };

      const endDrag = (event: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        stageEl.classList.remove("is-dragging");
        try {
          dom.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore if capture was already released.
        }
      };

      dom.addEventListener("pointerdown", onPointerDown);
      stageEl.addEventListener("pointermove", onPointerMove);
      dom.addEventListener("pointerup", endDrag);
      dom.addEventListener("pointercancel", endDrag);
      cleanupListeners.push(() => {
        dom.removeEventListener("pointerdown", onPointerDown);
        stageEl.removeEventListener("pointermove", onPointerMove);
        dom.removeEventListener("pointerup", endDrag);
        dom.removeEventListener("pointercancel", endDrag);
      });

      const resize = () => {
        const width = Math.max(1, hostEl.clientWidth);
        const height = Math.max(1, hostEl.clientHeight);
        gl.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(hostEl);

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            inView = entries.some((entry) => entry.isIntersecting);
          },
          { threshold: 0.05 },
        );
        io.observe(stageEl);
        cleanupListeners.push(() => io.disconnect());
      }

      const updateMarkers = () => {
        for (const anchor of anchors) {
          const element = markerRefs.current[anchor.id];
          if (!element) continue;
          const wanted =
            (viewRef.current === "tee" && anchor.garment === "tee") ||
            (viewRef.current === "trousers" && anchor.garment === "trousers");
          if (!wanted) {
            element.style.opacity = "0";
            element.style.pointerEvents = "none";
            continue;
          }
          anchor.object.getWorldPosition(spotVector);
          (anchor.garment === "tee" ? teeGroup : trouserGroup).getWorldPosition(
            centerVector,
          );
          toCamera.copy(camera.position).sub(spotVector).normalize();
          const facing = spotVector
            .clone()
            .sub(centerVector)
            .normalize()
            .dot(toCamera);
          spotVector.project(camera);
          const x = (spotVector.x * 0.5 + 0.5) * hostEl.clientWidth;
          const y = (-spotVector.y * 0.5 + 0.5) * hostEl.clientHeight;
          const onScreen =
            spotVector.z > -1 &&
            spotVector.z < 1 &&
            x > -30 &&
            x < hostEl.clientWidth + 30 &&
            y > -30 &&
            y < hostEl.clientHeight + 30;
          if (facing < -0.12 || !onScreen) {
            element.style.opacity = "0";
            element.style.pointerEvents = "none";
            continue;
          }
          element.style.opacity = "1";
          element.style.pointerEvents = "auto";
          element.style.left = `${x}px`;
          element.style.top = `${y}px`;
        }
      };

      let appliedTick = resetTickRef.current;
      let lastView = viewRef.current;

      const loop = (now: number) => {
        if (disposed) return;
        frame = window.requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!inView || document.hidden) return;

        if (viewRef.current !== lastView) {
          lastView = viewRef.current;
          applyView(lastView);
        }
        if (resetTickRef.current !== appliedTick) {
          appliedTick = resetTickRef.current;
          rotYRef.current = 0;
          rotXRef.current = 0.04;
          zoomRef.current = 1;
          spinVelocity = 0;
        }

        if (!dragging && Math.abs(spinVelocity) > 0.001) {
          rotYRef.current += spinVelocity * dt;
          spinVelocity *= Math.exp(-dt * 2.1);
        }
        if (!pausedRef.current && !dragging) {
          rotYRef.current += dt * 0.42;
        }
        turntable.rotation.y +=
          (rotYRef.current - turntable.rotation.y) * Math.min(1, dt * 5.5);
        turntable.rotation.x +=
          (rotXRef.current - turntable.rotation.x) * Math.min(1, dt * 6);

        const base =
          viewRef.current === "set" ? 10.2 : viewRef.current === "tee" ? 8.0 : 8.6;
        const narrow = camera.aspect < 0.86 ? 1.16 : 1;
        const targetZ = (base * narrow) / zoomRef.current;
        camera.position.z += (targetZ - camera.position.z) * Math.min(1, dt * 4);
        camera.lookAt(lookTarget);

        if (teeColorRef.current !== lastTeeHex) {
          lastTeeHex = teeColorRef.current;
          teeTarget.set(lastTeeHex);
          teeTrimTarget.copy(trimColor(lastTeeHex));
          applyGlbTint("tee");
        }
        if (trouserColorRef.current !== lastTrouserHex) {
          lastTrouserHex = trouserColorRef.current;
          trouserTarget.set(lastTrouserHex);
          trouserTrimTarget.copy(trimColor(lastTrouserHex));
          applyGlbTint("trousers");
        }
        const colorEase = Math.min(1, dt * 6);
        teeFabric.color.lerp(teeTarget, colorEase);
        teeFabric.sheenColor.copy(teeFabric.color);
        teeTrim.color.lerp(teeTrimTarget, colorEase);
        trouserFabric.color.lerp(trouserTarget, colorEase);
        trouserFabric.sheenColor.copy(trouserFabric.color);
        trouserTrim.color.lerp(trouserTrimTarget, colorEase);

        // Mood: ink colourways fade the stage into the ember night set.
        const moodHex =
          viewRef.current === "trousers"
            ? trouserColorRef.current
            : teeColorRef.current;
        const targetMood = hexLuminance(moodHex) < 30 ? 1 : 0;
        moodMix += (targetMood - moodMix) * Math.min(1, dt * 2.2);
        const ml = mood.light;
        const md = mood.dark;
        sweepMat.color.lerpColors(ml.sweep, md.sweep, moodMix);
        hemi.color.lerpColors(ml.hemiSky, md.hemiSky, moodMix);
        hemi.groundColor.lerpColors(ml.hemiGround, md.hemiGround, moodMix);
        hemi.intensity = ml.hemiInt + (md.hemiInt - ml.hemiInt) * moodMix;
        key.color.lerpColors(ml.keyColor, md.keyColor, moodMix);
        key.intensity = ml.keyInt + (md.keyInt - ml.keyInt) * moodMix;
        fill.color.lerpColors(ml.fillColor, md.fillColor, moodMix);
        fill.intensity = ml.fillInt + (md.fillInt - ml.fillInt) * moodMix;
        rim.color.lerpColors(ml.rimColor, md.rimColor, moodMix);
        rim.intensity = ml.rimInt + (md.rimInt - ml.rimInt) * moodMix;
        ghostMat.color.lerpColors(ml.ghostColor, md.ghostColor, moodMix);
        ghostMat.opacity =
          ml.ghostOpacity + (md.ghostOpacity - ml.ghostOpacity) * moodMix;
        glowMat.opacity =
          md.glowOpacity *
          moodMix *
          (0.92 + Math.sin(time * 0.8) * 0.08);
        gl.toneMappingExposure =
          ml.exposure + (md.exposure - ml.exposure) * moodMix;

        time += dt;
        turntable.position.y = Math.sin(time * 0.6) * 0.008;
        updateMarkers();
        gl.render(scene, camera);

        if (!announced) {
          announced = true;
          readyTimer = window.setTimeout(() => {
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
      window.clearTimeout(readyTimer);
      cleanupListeners.forEach((off) => off());
      resizeObserver?.disconnect();
      stageEl.classList.remove("is-dragging");
      disposables.forEach((item) => item.dispose());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentElement === host) {
          hostEl.removeChild(renderer.domElement);
        }
      }
    };
  }, [tee, trousers]);

  const chooseView = (next: FitView) => {
    viewRef.current = next;
    setView(next);
    setActiveSpot(null);
  };

  const chooseTeeColor = (index: number) => {
    teeColorRef.current = tee.colors[index].hex;
    setTeeColor(index);
  };

  const chooseTrouserColor = (index: number) => {
    trouserColorRef.current = trousers.colors[index].hex;
    setTrouserColor(index);
  };

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
  };

  const flip = (side: "front" | "back") => {
    const goal = side === "back" ? Math.PI : 0;
    const turns = Math.round((rotYRef.current - goal) / (Math.PI * 2));
    rotYRef.current = goal + turns * Math.PI * 2;
  };

  const zoomBy = (factor: number) => {
    zoomRef.current = Math.min(1.7, Math.max(0.62, zoomRef.current * factor));
  };

  const resetView = () => {
    resetTickRef.current += 1;
  };

  const toggleSpot = (id: string) => {
    setActiveSpot((current) => (current === id ? null : id));
  };

  const activeGarment = view === "trousers" ? trousers : tee;
  const stageInfo =
    view === "set"
      ? {
          kicker: labels.setKicker,
          name: labels.setName,
          price: labels.setPrice,
          caption: labels.setCaption,
          description: labels.setDescription,
          specs: [] as FitGarment["specs"],
        }
      : {
          kicker: activeGarment.kicker,
          name: activeGarment.name,
          price: activeGarment.price,
          caption: activeGarment.caption,
          description: activeGarment.description,
          specs: activeGarment.specs,
        };
  const moodHex =
    view === "trousers"
      ? trousers.colors[trouserColor]?.hex ?? "#dcd3c2"
      : tee.colors[teeColor]?.hex ?? "#0b20a8";
  const darkMood = hexLuminance(moodHex) < 30;
  const lineup: { key: FitView; kicker: string; name: string; price: string }[] = [
    { key: "tee", kicker: tee.kicker, name: tee.name, price: tee.price },
    {
      key: "trousers",
      kicker: trousers.kicker,
      name: trousers.name,
      price: trousers.price,
    },
    {
      key: "set",
      kicker: labels.setKicker,
      name: labels.setName,
      price: labels.setPrice,
    },
  ];

  return (
    <div
      className={`sfit sfit--${status} sfit--${view} sfit--mood-${
        darkMood ? "dark" : "light"
      }`}
    >
      <div className="sfit-stage">
        <div
          className="sfit-canvas"
          ref={hostRef}
          role="img"
          aria-label={labels.canvasAlt}
        />

        <div className="sfit-fallback" aria-hidden={status !== "fallback"}>
          <Image
            src="/work/sila/fabric.jpg"
            alt={status === "fallback" ? labels.fallbackAlt : ""}
            fill
            sizes="100vw"
          />
          {status === "fallback" ? <span>{labels.fallbackNote}</span> : null}
        </div>

        {status === "loading" ? (
          <div className="sfit-loading" role="status">
            <span aria-hidden="true" />
            {labels.loading}
          </div>
        ) : null}

        <div className="sfit-stage-top">
          <span className="sfit-live">
            <i aria-hidden="true" />
            {labels.live}
          </span>
          <div className="sfit-caption">
            <span>{stageInfo.kicker}</span>
            <strong>{stageInfo.caption}</strong>
          </div>
          <a className="sfit-shop" href="/demo/sila#collection">
            {labels.shopRange}
            <ArrowUpRight />
          </a>
        </div>

        {status === "ready"
          ? (view === "tee" ? tee : view === "trousers" ? trousers : null)
              ?.hotspots.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  ref={(node) => {
                    markerRefs.current[spot.id] = node;
                  }}
                  className={`sfit-marker${
                    activeSpot === spot.id ? " is-active" : ""
                  }`}
                  aria-label={`${labels.detailsAria}: ${spot.title}`}
                  aria-pressed={activeSpot === spot.id}
                  onClick={() => toggleSpot(spot.id)}
                >
                  {spot.num}
                </button>
              ))
          : null}

        {status === "ready" ? (
          <div className="sfit-hint" aria-hidden="true">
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
            {labels.drag}
          </div>
        ) : null}

        {status === "ready" ? (
          <div className="sfit-dock">
            {view !== "trousers" ? (
              <div className="sfit-swatch-group">
                <span className="sfit-swatch-label">
                  {labels.colorLabel} · {tee.name}
                </span>
                <div
                  className="sfit-swatch-row"
                  role="group"
                  aria-label={`${labels.paletteLabel}: ${tee.name}`}
                >
                  {tee.colors.map((color, index) => (
                    <button
                      key={color.name}
                      type="button"
                      className={index === teeColor ? "is-active" : undefined}
                      style={{ backgroundColor: color.hex }}
                      aria-label={`${labels.colorLabel}: ${color.name}`}
                      aria-pressed={index === teeColor}
                      onClick={() => chooseTeeColor(index)}
                    >
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {view !== "tee" ? (
              <div className="sfit-swatch-group">
                <span className="sfit-swatch-label">
                  {labels.colorLabel} · {trousers.name}
                </span>
                <div
                  className="sfit-swatch-row"
                  role="group"
                  aria-label={`${labels.paletteLabel}: ${trousers.name}`}
                >
                  {trousers.colors.map((color, index) => (
                    <button
                      key={color.name}
                      type="button"
                      className={
                        index === trouserColor ? "is-active" : undefined
                      }
                      style={{ backgroundColor: color.hex }}
                      aria-label={`${labels.colorLabel}: ${color.name}`}
                      aria-pressed={index === trouserColor}
                      onClick={() => chooseTrouserColor(index)}
                    >
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {status === "ready" ? (
          <div className="sfit-stage-bottom">
            <div className="sfit-buy">
              <span className="sfit-buy-kicker">{stageInfo.kicker}</span>
              <strong className="sfit-buy-name">{stageInfo.name}</strong>
              <span className="sfit-buy-price">{stageInfo.price}</span>
            </div>
            <div className="sfit-controls" aria-label={labels.controlsLabel}>
              <div className="sfit-control-group">
                <button
                  type="button"
                  onClick={togglePause}
                  aria-pressed={paused}
                >
                  {paused ? labels.play : labels.pause}
                </button>
              </div>
              <div className="sfit-control-group">
                <button type="button" onClick={() => flip("front")}>
                  {labels.front}
                </button>
                <button type="button" onClick={() => flip("back")}>
                  {labels.back}
                </button>
              </div>
              <div className="sfit-control-group">
                <button
                  type="button"
                  onClick={() => zoomBy(1.22)}
                  aria-label={labels.zoomIn}
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => zoomBy(0.82)}
                  aria-label={labels.zoomOut}
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={resetView}
                  aria-label={labels.reset}
                >
                  ⟲
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="dm-wrap sfit-body">
        <div className="sfit-lineup-wrap">
          <span className="sfit-lineup-label">{labels.lineupKicker}</span>
          <div
            className="sfit-lineup"
            role="tablist"
            aria-label={labels.viewsLabel}
          >
            {lineup.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={view === item.key}
                className={`sfit-lineup-card${
                  view === item.key ? " is-active" : ""
                }`}
                onClick={() => chooseView(item.key)}
              >
                <span className="sfit-lineup-kicker">{item.kicker}</span>
                <strong>{item.name}</strong>
                <span className="sfit-lineup-price">{item.price}</span>
                <ArrowUpRight aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <section className="sfit-info" aria-label={labels.pieceLabel}>
          <div className="sfit-info-copy">
            <span className="sfit-kicker">{labels.pieceLabel}</span>
            <h2 className="sfit-name">{stageInfo.name}</h2>
            <p className="sfit-desc">{stageInfo.description}</p>
          </div>
          <dl className="sfit-specs">
            {(view === "set"
              ? [
                  { label: tee.name, value: tee.price },
                  { label: trousers.name, value: trousers.price },
                  { label: labels.setName, value: labels.setPrice },
                ]
              : stageInfo.specs
            ).map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

      <section className="sfit-details" aria-labelledby="sfit-details-title">
        <div className="sfit-details-head">
          <h3 id="sfit-details-title">{labels.detailsKicker}</h3>
          <p>{labels.detailsHint}</p>
        </div>
        <div className="sfit-detail-grid">
          {(view === "set"
            ? [tee, trousers]
            : [activeGarment]
          ).map((garment) =>
            garment.hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                className={`sfit-detail${
                  activeSpot === spot.id ? " is-active" : ""
                }`}
                aria-pressed={activeSpot === spot.id}
                onClick={() => toggleSpot(spot.id)}
              >
                <span className="sfit-detail-num">{spot.num}</span>
                <span className="sfit-detail-copy">
                  <strong>{spot.title}</strong>
                  <small>{spot.body}</small>
                </span>
              </button>
            )),
          )}
        </div>
      </section>

      <section className="sfit-measure" aria-label={labels.measureTitle}>
        <div className="sfit-measure-head">
          <h3>{labels.measureTitle}</h3>
          <p>{labels.measureNote}</p>
        </div>
        <div className="sfit-measure-grid">
          {(view === "set" ? [tee, trousers] : [activeGarment]).map(
            (garment) => (
              <article className="sfit-measure-card" key={garment.key}>
                <header>
                  <span>{garment.kicker}</span>
                  <strong>{garment.measureTitle}</strong>
                </header>
                <ul className="sfit-measure-list">
                  {garment.measurements.map((measure) => (
                    <li key={measure.label}>
                      <span>{measure.label}</span>
                      <strong>
                        {measure.value}
                        <small> cm</small>
                      </strong>
                    </li>
                  ))}
                </ul>
                <div className="sfit-chart">
                  <span className="sfit-chart-title">{garment.chart.title}</span>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">cm</th>
                        {garment.chart.columns.map((column) => (
                          <th scope="col" key={column}>
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {garment.chart.rows.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          {row.values.map((value, index) => (
                            <td key={`${row.label}-${index}`}>{value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ),
          )}
        </div>
      </section>
      </div>
    </div>
  );
}
