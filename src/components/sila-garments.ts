/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

/*
 * Hand-built garment meshes for the Sila 3D fit room.
 * Pure geometry: no materials, no DOM, no React. The viewer creates the
 * materials so colourways can be animated, then disposes every geometry.
 */

import type * as THREE from "three";

type ThreeModule = typeof import("three");

const TAU = Math.PI * 2;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smooth(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function signedPow(value: number, exponent: number) {
  return Math.sign(value) * Math.pow(Math.abs(value), exponent);
}

function angleDistance(a: number, b: number) {
  let delta = (a - b) % TAU;
  if (delta > Math.PI) delta -= TAU;
  if (delta < -Math.PI) delta += TAU;
  return delta;
}

function gridGeometry(
  three: ThreeModule,
  uSegments: number,
  vSegments: number,
  point: (u: number, v: number) => [number, number, number],
) {
  const columns = uSegments + 1;
  const rows = vSegments + 1;
  const positions = new Float32Array(columns * rows * 3);
  const uvs = new Float32Array(columns * rows * 2);

  for (let row = 0; row < rows; row += 1) {
    const v = row / vSegments;
    for (let column = 0; column < columns; column += 1) {
      const u = column / uSegments;
      const [x, y, z] = point(u, v);
      const index = row * columns + column;
      positions[index * 3] = x;
      positions[index * 3 + 1] = y;
      positions[index * 3 + 2] = z;
      uvs[index * 2] = u;
      uvs[index * 2 + 1] = v;
    }
  }

  const indices: number[] = [];
  for (let row = 0; row < vSegments; row += 1) {
    for (let column = 0; column < uSegments; column += 1) {
      const a = row * columns + column;
      const b = a + 1;
      const c = a + columns;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new three.BufferGeometry();
  geometry.setAttribute("position", new three.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new three.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function closedTube(
  three: ThreeModule,
  points: THREE.Vector3[],
  radius: number,
  tubularSegments: number,
  radialSegments = 8,
) {
  const curve = new three.CatmullRomCurve3(points, true, "centripetal");
  return new three.TubeGeometry(
    curve,
    tubularSegments,
    radius,
    radialSegments,
    true,
  );
}

function addMesh(
  three: ThreeModule,
  group: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  options: { mirror?: boolean; castShadow?: boolean } = {},
) {
  const mesh = new three.Mesh(geometry, material);
  if (options.mirror) mesh.scale.x = -1;
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

/* --------------------------------------------------------------------------
   T-shirt
   -------------------------------------------------------------------------- */

const TEE_HEM = -1.22;
const TEE_SHOULDER = 1.04;
const TEE_NECK_Y = 1.13;
const TEE_NECK_RX = 0.27;
const TEE_NECK_RZ = 0.21;

function teeRx(s: number) {
  return 0.72 + 0.1 * smooth(s / 0.62) - 0.035 * smooth((s - 0.8) / 0.2);
}

function teeRz(s: number) {
  return 0.265 + 0.045 * smooth(s / 0.7);
}

function teeSection(theta: number, s: number) {
  const hemWeight = 1 - s;
  const fold =
    1 +
    (0.018 + 0.032 * hemWeight) * Math.sin(theta * 3 + s * 4.6) +
    0.008 * Math.sin(theta * 5 - s * 3.2) +
    0.012 * hemWeight * Math.sin(theta * 7 + s * 9) +
    0.011 * hemWeight * Math.sin(theta * 11 + s * 22) +
    0.007 * Math.sin(theta * 17 - s * 30 + 1.7);
  const rx = teeRx(s);
  const rz = teeRz(s);
  return {
    x: rx * fold * signedPow(Math.cos(theta), 0.86),
    z: rz * fold * signedPow(Math.sin(theta), 0.86) * (1 - 0.055 * Math.sin(theta)),
  };
}

function buildTee(
  three: ThreeModule,
  fabric: THREE.Material,
  trim: THREE.Material,
) {
  const group = new three.Group();

  // Body: hem to shoulder seam.
  const body = gridGeometry(three, 88, 34, (u, v) => {
    const theta = u * TAU;
    const s = v;
    const section = teeSection(theta, s);
    const wave = Math.pow(1 - s, 3) * 0.028 * Math.sin(theta * 3 + 1.3);
    return [section.x, lerp(TEE_HEM, TEE_SHOULDER, s) + wave, section.z];
  });
  addMesh(three, group, body, fabric);

  // Shoulder plane: an annulus from the shoulder line into the neck hole.
  const shoulder = gridGeometry(three, 88, 14, (u, v) => {
    const theta = u * TAU;
    const t = v;
    const outer = teeSection(theta, 1);
    const innerX = TEE_NECK_RX * signedPow(Math.cos(theta), 0.86);
    const innerZ = TEE_NECK_RZ * signedPow(Math.sin(theta), 0.86);
    const outerY =
      TEE_SHOULDER - 0.16 * Math.pow(Math.abs(Math.cos(theta)), 1.6);
    const y =
      lerp(outerY, TEE_NECK_Y, t) + 0.018 * Math.sin(Math.PI * t);
    return [lerp(outer.x, innerX, t), y, lerp(outer.z, innerZ, t)];
  });
  addMesh(three, group, shoulder, fabric);

  // Dark inner neck shadow so the opening reads with depth.
  const neckDisc = new three.Mesh(
    new three.CircleGeometry(0.26, 40),
    trim,
  );
  neckDisc.rotation.x = -Math.PI / 2;
  neckDisc.scale.set(1, TEE_NECK_RZ / TEE_NECK_RX, 1);
  neckDisc.position.set(0, TEE_NECK_Y - 0.055, 0);
  neckDisc.receiveShadow = true;
  group.add(neckDisc);

  // Ribbed collar band hugging the neckline.
  const collarBand = gridGeometry(three, 88, 3, (u, v) => {
    const theta = u * TAU;
    const t = v * 0.24;
    const outer = teeSection(theta, 1);
    const innerX = TEE_NECK_RX * signedPow(Math.cos(theta), 0.86) * 1.01;
    const innerZ = TEE_NECK_RZ * signedPow(Math.sin(theta), 0.86) * 1.01;
    const outerY =
      TEE_SHOULDER - 0.16 * Math.pow(Math.abs(Math.cos(theta)), 1.6);
    const y = lerp(TEE_NECK_Y + 0.012, outerY, t) + 0.02 * Math.sin(Math.PI * t);
    return [lerp(innerX, outer.x, t), y, lerp(innerZ, outer.z, t)];
  });
  addMesh(three, group, collarBand, trim);

  // Ribbed crew collar.
  const collarPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 96; i += 1) {
    const theta = (i / 96) * TAU;
    collarPoints.push(
      new three.Vector3(
        TEE_NECK_RX * signedPow(Math.cos(theta), 0.86),
        TEE_NECK_Y,
        TEE_NECK_RZ * signedPow(Math.sin(theta), 0.86),
      ),
    );
  }
  addMesh(
    three,
    group,
    closedTube(three, collarPoints, 0.045, 120, 10),
    trim,
  );

  // Short sleeves, built on the right and mirrored to the left.
  const sleeveStart = new three.Vector3(0.66, 0.74, 0);
  const sleeveEnd = new three.Vector3(1.3, 0.36, 0);
  const axis = sleeveEnd.clone().sub(sleeveStart);
  const direction = axis.clone().normalize();
  const lift = new three.Vector3(-direction.y, direction.x, 0).normalize();

  const sleevePoint = (u: number, v: number) => {
    const theta = u * TAU;
    const t = v;
    const center = sleeveStart
      .clone()
      .addScaledVector(axis, t)
      .add(new three.Vector3(0, -0.06 * Math.sin(Math.PI * t), 0.07 * Math.sin(Math.PI * t)));
    const radius = lerp(0.27, 0.215, t);
    const depth = lerp(0.24, 0.195, t);
    const ripple =
      1 + 0.018 * Math.sin(theta * 3 + t * 4) + 0.01 * Math.sin(theta * 6 - t * 5);
    const x =
      center.x + lift.x * radius * Math.cos(theta) * ripple;
    const y =
      center.y + lift.y * radius * Math.cos(theta) * ripple;
    const z = center.z + depth * Math.sin(theta) * ripple;
    return [x, y, z] as [number, number, number];
  };

  const sleeve = gridGeometry(three, 44, 16, sleevePoint);
  addMesh(three, group, sleeve, fabric);
  addMesh(three, group, sleeve, fabric, { mirror: true });

  const sleeveHemPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 48; i += 1) {
    const theta = (i / 48) * TAU;
    const center = sleeveStart
      .clone()
      .addScaledVector(axis, 1)
      .add(new three.Vector3(0, -0.06 * Math.sin(Math.PI), 0));
    sleeveHemPoints.push(
      new three.Vector3(
        center.x + lift.x * 0.215 * Math.cos(theta),
        center.y + lift.y * 0.215 * Math.cos(theta),
        center.z + 0.195 * Math.sin(theta),
      ),
    );
  }
  const sleeveHem = closedTube(three, sleeveHemPoints, 0.022, 72, 7);
  addMesh(three, group, sleeveHem, trim);
  addMesh(three, group, sleeveHem, trim, { mirror: true });

  // Armhole seam where the sleeve joins the body.
  const armholePoints: THREE.Vector3[] = [];
  for (let i = 0; i < 48; i += 1) {
    const theta = (i / 48) * TAU;
    const point = sleevePoint(theta, 0.05);
    armholePoints.push(new three.Vector3(point[0], point[1], point[2]));
  }
  const armhole = closedTube(three, armholePoints, 0.013, 72, 7);
  addMesh(three, group, armhole, trim);
  addMesh(three, group, armhole, trim, { mirror: true });

  // Bottom hem band, then its stitched edge.
  const hemBand = gridGeometry(three, 88, 2, (u, v) => {
    const theta = u * TAU;
    const section = teeSection(theta, v * 0.06);
    return [
      section.x * 1.015,
      lerp(TEE_HEM, TEE_HEM + 0.16, v),
      section.z * 1.015,
    ];
  });
  addMesh(three, group, hemBand, trim);

  const hemPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 72; i += 1) {
    const theta = (i / 72) * TAU;
    const section = teeSection(theta, 0.01);
    hemPoints.push(new three.Vector3(section.x, TEE_HEM + 0.035, section.z));
  }
  addMesh(
    three,
    group,
    closedTube(three, hemPoints, 0.022, 96, 7),
    trim,
  );

  return group;
}

/* --------------------------------------------------------------------------
   Trousers
   -------------------------------------------------------------------------- */

const TROUSER_HEM = -1.72;

function waistPoint(theta: number, offset = 1) {
  return {
    x: 0.845 * signedPow(Math.cos(theta), 0.85) * offset,
    z: 0.405 * signedPow(Math.sin(theta), 0.85) * offset,
  };
}

function waistNormalAngle(theta: number) {
  return Math.atan2(
    Math.cos(theta) * 0.405,
    Math.sin(theta) * 0.845,
  );
}

function hipRx(s: number) {
  return 0.845 + 0.07 * Math.sin(Math.PI * s) - 0.015 * s;
}

function hipRz(s: number) {
  return 0.405 + 0.055 * Math.sin(Math.PI * s) + 0.03 * s;
}

function hipSection(theta: number, s: number) {
  const fold =
    1 + 0.009 * Math.sin(theta * 3 - s * 2.4) + 0.004 * Math.sin(theta * 5 + s);
  const taper = 1 - 0.16 * smooth((s - 0.65) / 0.35);
  return {
    x: hipRx(s) * fold * taper * signedPow(Math.cos(theta), 0.85),
    z: hipRz(s) * fold * taper * signedPow(Math.sin(theta), 0.85),
    y: 1.52 - 1.12 * s,
  };
}

function legSection(sign: number, theta: number, v: number, grow = 1) {
  const y = TROUSER_HEM + 2.7 * v;
  const centerX = 0.44 + 0.02 * v;
  const rx = (0.34 + 0.09 * Math.pow(v, 1.5)) * grow;
  const rz = (0.34 + 0.08 * Math.pow(v, 1.3)) * grow;
  const stacking =
    1 -
    0.02 * Math.exp(-Math.pow((v - 0.06) / 0.05, 2)) -
    0.012 * Math.exp(-Math.pow((v - 0.16) / 0.06, 2)) -
    0.008 * Math.exp(-Math.pow((v - 0.55) / 0.12, 2));
  const fold =
    (1 +
      0.016 * Math.sin(theta * 2 + v * 3) * (1 - v * 0.4) +
      0.006 * Math.sin(theta * 6 - v * 8)) *
    stacking;
  const crease =
    0.014 *
      Math.exp(-Math.pow(angleDistance(theta, Math.PI / 2), 2) / 0.03) -
    0.01 *
      Math.exp(-Math.pow(angleDistance(theta, Math.PI * 1.5), 2) / 0.04);
  return {
    x: sign * centerX + rx * fold * signedPow(Math.cos(theta), 0.9),
    y,
    z: rz * fold * signedPow(Math.sin(theta), 0.9) + crease + 0.055 * Math.exp(-Math.pow((v - 0.45) / 0.16, 2)),
  };
}

function buildTrousers(
  three: ThreeModule,
  fabric: THREE.Material,
  trim: THREE.Material,
) {
  const group = new three.Group();

  // Waistband.
  const waistband = gridGeometry(three, 80, 8, (u, v) => {
    const theta = u * TAU;
    const point = waistPoint(theta);
    return [point.x, 1.52 + 0.2 * v, point.z];
  });
  addMesh(three, group, waistband, fabric);

  // Dark inner waist shadow so the opening reads with depth.
  const waistDisc = new three.Mesh(new three.CircleGeometry(0.82, 48), trim);
  waistDisc.rotation.x = -Math.PI / 2;
  waistDisc.scale.set(1, 0.48, 1);
  waistDisc.position.set(0, 1.7, 0);
  waistDisc.receiveShadow = true;
  group.add(waistDisc);

  const waistTopPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 80; i += 1) {
    const theta = (i / 80) * TAU;
    const point = waistPoint(theta, 1.002);
    waistTopPoints.push(new three.Vector3(point.x, 1.72, point.z));
  }
  addMesh(
    three,
    group,
    closedTube(three, waistTopPoints, 0.019, 100, 7),
    trim,
  );

  const waistStitchPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 80; i += 1) {
    const theta = (i / 80) * TAU;
    const point = waistPoint(theta, 1.012);
    waistStitchPoints.push(new three.Vector3(point.x, 1.565, point.z));
  }
  addMesh(
    three,
    group,
    closedTube(three, waistStitchPoints, 0.009, 100, 6),
    trim,
  );

  // Hips: waistband down to the crotch.
  const hips = gridGeometry(three, 80, 28, (u, v) => {
    const theta = u * TAU;
    const section = hipSection(theta, v);
    return [section.x, section.y, section.z];
  });
  addMesh(three, group, hips, fabric);

  // Legs and turned cuffs.
  const rightLeg = gridGeometry(three, 48, 32, (u, v) => {
    const theta = u * TAU;
    const section = legSection(1, theta, v);
    return [section.x, section.y, section.z];
  });
  addMesh(three, group, rightLeg, fabric);
  addMesh(three, group, rightLeg, fabric, { mirror: true });

  const rightCuff = gridGeometry(three, 48, 4, (u, v) => {
    const theta = u * TAU;
    const section = legSection(1, theta, v * 0.05, 1.022);
    return [section.x, section.y, section.z];
  });
  addMesh(three, group, rightCuff, trim);
  addMesh(three, group, rightCuff, trim, { mirror: true });

  // Outer leg seams.
  const seamPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i += 1) {
    const v = 0.08 + 0.77 * (i / 10);
    const section = legSection(1, 0, v);
    seamPoints.push(new three.Vector3(section.x + 0.006, section.y, section.z));
  }
  const seamCurve = new three.CatmullRomCurve3(seamPoints, false, "centripetal");
  const seam = new three.TubeGeometry(seamCurve, 36, 0.009, 6, false);
  addMesh(three, group, seam, trim);
  addMesh(three, group, seam, trim, { mirror: true });

  // Pressed front creases.
  const creasePoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i += 1) {
    const v = 0.12 + 0.76 * (i / 10);
    const section = legSection(1, Math.PI / 2, v);
    creasePoints.push(
      new three.Vector3(section.x, section.y, section.z + 0.004),
    );
  }
  const creaseCurve = new three.CatmullRomCurve3(
    creasePoints,
    false,
    "centripetal",
  );
  const crease = new three.TubeGeometry(creaseCurve, 36, 0.008, 6, false);
  addMesh(three, group, crease, trim);
  addMesh(three, group, crease, trim, { mirror: true });

  // Belt loops.
  const loopGeometry = new three.BoxGeometry(0.052, 0.26, 0.022);
  const loopAngles = [
    Math.PI / 2 - 0.72,
    Math.PI / 2 + 0.72,
    0.12,
    Math.PI - 0.12,
    Math.PI * 1.5,
  ];
  for (const theta of loopAngles) {
    const point = waistPoint(theta, 1.022);
    const loop = new three.Mesh(loopGeometry, trim);
    loop.position.set(point.x, 1.6, point.z);
    loop.rotation.y = waistNormalAngle(theta);
    loop.castShadow = true;
    loop.receiveShadow = true;
    group.add(loop);
  }

  // Covered button.
  const buttonGeometry = new three.CylinderGeometry(0.048, 0.048, 0.018, 28);
  const button = new three.Mesh(buttonGeometry, trim);
  button.rotation.x = Math.PI / 2;
  button.position.set(0.0, 1.58, 0.407);
  button.castShadow = true;
  group.add(button);

  // Curved fly seam.
  const flyPoints = [
    new three.Vector3(0.062, 1.545, 0.42),
    new three.Vector3(0.062, 1.4, 0.44),
    new three.Vector3(0.06, 1.18, 0.475),
    new three.Vector3(0.03, 1.02, 0.482),
    new three.Vector3(-0.07, 0.94, 0.46),
  ];
  const flyCurve = new three.CatmullRomCurve3(flyPoints, false, "centripetal");
  addMesh(
    three,
    group,
    new three.TubeGeometry(flyCurve, 40, 0.011, 6, false),
    trim,
  );

  // Slanted side-pocket openings.
  const pocketPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 5; i += 1) {
    const t = i / 4;
    const s = 0.1 + 0.38 * t;
    const theta = 0.78 + 0.34 * t;
    const rx = hipRx(s);
    const rz = hipRz(s);
    pocketPoints.push(
      new three.Vector3(
        rx * signedPow(Math.cos(theta), 0.85) * 1.018,
        hipSection(theta, s).y,
        rz * signedPow(Math.sin(theta), 0.85) * 1.018,
      ),
    );
  }
  const pocketCurve = new three.CatmullRomCurve3(
    pocketPoints,
    false,
    "centripetal",
  );
  const pocket = new three.TubeGeometry(pocketCurve, 32, 0.013, 6, false);
  addMesh(three, group, pocket, trim);
  addMesh(three, group, pocket, trim, { mirror: true });

  // Back welt pockets.
  const weltGeometry = new three.BoxGeometry(0.3, 0.035, 0.026);
  for (const theta of [Math.PI * 1.5 + 0.5, Math.PI * 1.5 - 0.5]) {
    const rx = hipRx(0.34);
    const rz = hipRz(0.34);
    const x = rx * signedPow(Math.cos(theta), 0.85) * 1.015;
    const z = rz * signedPow(Math.sin(theta), 0.85) * 1.015;
    const welt = new three.Mesh(weltGeometry, trim);
    welt.position.set(x, 1.17, z);
    welt.rotation.y = waistNormalAngle(theta);
    welt.castShadow = true;
    group.add(welt);
  }

  return group;
}

export function buildGarment(
  three: ThreeModule,
  kind: "tee" | "trousers",
  fabric: THREE.Material,
  trim: THREE.Material,
) {
  return kind === "tee"
    ? buildTee(three, fabric, trim)
    : buildTrousers(three, fabric, trim);
}
