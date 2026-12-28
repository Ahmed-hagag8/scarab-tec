"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { GammaCorrectionShader } from "three/examples/jsm/shaders/GammaCorrectionShader.js";
import { CopyShader } from "three/examples/jsm/shaders/CopyShader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const CONFIG = {
  rimColor: "#c1faff",
  rimPower: 2.4,
  nightLights: 10,
  terrainDepth: 0.33,
  terrainShade: 1.3,
  oceanGlint: 0.45,
  oceanDeep: 0.12,
  oceanFlow: 3,
  oceanFlowSpeed: 0.8,
  oceanFlowScale: 2.1,
  glowColor: "#3a6cff",
  glowIntensity: 3.35,
  planetRadius: 1.95,
  spin: 0.03,
  initRotation: 2.07,
  tilt: 0.37,
  autoRotate: 0,
  cloud1Height: 1.005,
  cloud1Opacity: 0.6,
  cloud1Spin: 0.06,
  cloud2Height: 1.03,
  cloud2Opacity: 0.5,
  cloud2Spin: 0.14,
  cloud3Height: 1.075,
  cloud3Opacity: 0.5,
  cloud3Spin: 0.1,
  bgColor: "#040a1e",
  flameColor: "#3a6cff",
  flameColor2: "#c1faff",
  flameAmt: 0.15,
  atmoColor: "#9fc4ff",
  atmoCount: 320,
  atmoSize: 22,
  atmoSpeed: 0.8,
  starColor: "#cfe0ff",
  starCount: 1400,
  starSize: 1.6,
  starFlicker: 1,
  markerColor: "#ffd27a",
  markerCount: 60,
  markerSize: 16,
  markerSpeed: 0.5,
} as const;

const LAYERS = {
  NONE: 0,
  TORUS_SCENE: 1,
  BLOOM_SCENE: 2,
  ENTIRE_SCENE: 3,
} as const;

interface Stop {
  p: number;
  v: number;
}

const STOPS_X: Stop[] = [
  { p: 0, v: 0 },
  { p: 0.32, v: -3.1 },
  { p: 0.64, v: 3.2 },
  { p: 1, v: 0 },
];
const STOPS_Y: Stop[] = [
  { p: 0, v: -4.5 },
  { p: 0.32, v: 0.55 },
  { p: 0.64, v: 0.45 },
  { p: 1, v: 0.15 },
];
const STOPS_S: Stop[] = [
  { p: 0, v: 2.15 },
  { p: 0.32, v: 1.0 },
  { p: 0.64, v: 0.92 },
  { p: 1, v: 1.12 },
];

const ENTRY_DUR = 1.9;
const ENTRY_START_Y = -6.5;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const hexToVec3 = (hex: string) => {
  const c = new THREE.Color(hex);
  return new THREE.Vector3(c.r, c.g, c.b);
};

function sample(stops: Stop[], p: number): number {
  if (p <= stops[0].p) return stops[0].v;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p <= b.p) {
      const t = clamp((p - a.p) / (b.p - a.p), 0, 1);
      const s = t * t * (3 - 2 * t);
      return a.v + (b.v - a.v) * s;
    }
  }
  return stops[stops.length - 1].v;
}

/* Shared simplex noise (GLSL) — verbatim from spec */
const SNOISE = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 * C.xxx; vec3 x2 = x0 - i2 + 2.0 * C.xxx; vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ *ns.x + ns.yyyy; vec4 y = y_ *ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0; vec4 s1 = floor(b1)*2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy,h.x); vec3 p1 = vec3(a0.zw,h.y); vec3 p2 = vec3(a1.xy,h.z); vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0); m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

/**
 * Generates a soft procedural tileable cloud texture on an offscreen canvas
 * so the 3 cloud shells never fail on CORS or missing remote images.
 */
function createProceduralCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const puffs = 48;
    for (let i = 0; i < puffs; i++) {
      const cx = Math.random() * size;
      const cy = Math.random() * size;
      const r = 22 + Math.random() * 44;
      const alpha = 0.05 + Math.random() * 0.14;
      // Tile across edges
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          const g = ctx.createRadialGradient(
            cx + ox,
            cy + oy,
            0,
            cx + ox,
            cy + oy,
            r
          );
          g.addColorStop(0, `rgba(210, 242, 255, ${alpha})`);
          g.addColorStop(0.55, `rgba(140, 210, 255, ${alpha * 0.45})`);
          g.addColorStop(1, "rgba(120, 195, 255, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

/**
 * Generates a procedural metallic-cyan night-lights / circuit-seam texture
 * used as `nightBlendTexture` on the 3D Scarab carapace shader.
 */
function createScarabTexture(): {
  albedo: THREE.CanvasTexture;
  nightLights: THREE.CanvasTexture;
} {
  const size = 512;

  // Base deep oceanic-blue crystal plate map with subtle facets
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d");
  if (actx) {
    const grad = actx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, "#052d5c");
    grad.addColorStop(0.32, "#0088d6");
    grad.addColorStop(0.55, "#00bfff");
    grad.addColorStop(0.82, "#0069b4");
    grad.addColorStop(1, "#04244a");
    actx.fillStyle = grad;
    actx.fillRect(0, 0, size, size);

    // Subtle crystalline sheen bands
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 18 + Math.random() * 68;
      const g = actx.createRadialGradient(x, y, 0, x, y, r);
      const bright = Math.random() > 0.45;
      g.addColorStop(
        0,
        bright ? "rgba(120, 238, 255, 0.16)" : "rgba(4, 30, 72, 0.18)"
      );
      g.addColorStop(1, "rgba(0,0,0,0)");
      actx.fillStyle = g;
      actx.beginPath();
      actx.arc(x, y, r, 0, Math.PI * 2);
      actx.fill();
    }
  }

  // Night-lights / glowing micro-circuit speckles
  const nCanvas = document.createElement("canvas");
  nCanvas.width = size;
  nCanvas.height = size;
  const nctx = nCanvas.getContext("2d");
  if (nctx) {
    nctx.fillStyle = "#000000";
    nctx.fillRect(0, 0, size, size);
    // Fine luminous trace grid
    nctx.strokeStyle = "rgba(93, 240, 255, 0.08)";
    nctx.lineWidth = 1;
    for (let i = 0; i < 24; i++) {
      const y = (i / 24) * size;
      nctx.beginPath();
      nctx.moveTo(0, y);
      nctx.lineTo(size, y);
      nctx.stroke();
    }
    // Glowing city-like data nodes
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 0.8 + Math.random() * 2.2;
      const g = nctx.createRadialGradient(x, y, 0, x, y, r * 2.2);
      g.addColorStop(
        0,
        Math.random() > 0.25
          ? "rgba(140, 248, 255, 0.55)"
          : "rgba(93, 240, 168, 0.65)"
      );
      g.addColorStop(1, "rgba(0,0,0,0)");
      nctx.fillStyle = g;
      nctx.beginPath();
      nctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
      nctx.fill();
    }
  }

  const albedo = new THREE.CanvasTexture(aCanvas);
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;

  const nightLights = new THREE.CanvasTexture(nCanvas);
  nightLights.wrapS = THREE.RepeatWrapping;
  nightLights.wrapT = THREE.RepeatWrapping;

  return { albedo, nightLights };
}

/**
 * Helper: mirror a 2D shape horizontally to produce symmetric scarab plates.
 */
function mirrorShapeX(shape: THREE.Shape): THREE.Shape {
  const pts = shape.getPoints(32);
  const mirrored = new THREE.Shape();
  if (pts.length > 0) {
    mirrored.moveTo(-pts[0].x, pts[0].y);
    for (let i = pts.length - 1; i >= 0; i--) {
      mirrored.lineTo(-pts[i].x, pts[i].y);
    }
    mirrored.closePath();
  }
  return mirrored;
}

/**
 * Helper: gently dome the front (+Z) face of an extruded scarab plate so it
 * feels sculpted & jewel-like instead of flat.
 */
function applyDomeSculpt(
  geometry: THREE.BufferGeometry,
  strength = 0.22,
  falloff = 1.9
) {
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const dist = Math.sqrt(x * x * 0.85 + y * y * 0.55);
    const dome = Math.max(0, 1 - dist / falloff);
    const curve = dome * dome * strength;
    pos.setZ(i, z + (z >= 0 ? curve : -curve * 0.55));
  }
  geometry.computeVertexNormals();
}

/**
 * Builds the 3D Scarab solid matching `public/images/scarab-icon.png` and
 * `public/images/scarab-3d-blue.jpg`, centered at origin and scaled to match
 * `CONFIG.planetRadius`.
 */
function buildScarabSolid(
  material: THREE.Material,
  seamMaterial: THREE.Material
): {
  group: THREE.Group;
  plateMeshes: THREE.Mesh[];
  geometries: THREE.BufferGeometry[];
} {
  const group = new THREE.Group();
  const plateMeshes: THREE.Mesh[] = [];
  const geometries: THREE.BufferGeometry[] = [];

  const extrudeBase = (depth: number, bevelThickness: number, bevelSize: number): THREE.ExtrudeGeometryOptions => ({
    depth,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 2,
    bevelSize,
    bevelThickness,
    curveSegments: 28,
  });

  const addPlate = (
    shape: THREE.Shape,
    opts: THREE.ExtrudeGeometryOptions,
    zOffset = 0,
    domeStrength = 0.2,
    mat: THREE.Material = material
  ) => {
    const geo = new THREE.ExtrudeGeometry(shape, opts);
    geo.translate(0, 0, -((opts.depth ?? 0.2) * 0.5));
    if (domeStrength > 0) applyDomeSculpt(geo, domeStrength, 1.9);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = zOffset;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.layers.set(LAYERS.ENTIRE_SCENE);
    group.add(mesh);
    plateMeshes.push(mesh);
    geometries.push(geo);
  };

  // 1. RIGHT WING SHELL (Elytron) + mirrored LEFT
  const rightWing = new THREE.Shape();
  rightWing.moveTo(0.05, 0.08);
  rightWing.bezierCurveTo(0.06, -0.02, 0.16, -0.1, 0.34, -0.05);
  rightWing.bezierCurveTo(0.56, 0.02, 0.72, 0.08, 0.76, 0.08);
  rightWing.bezierCurveTo(0.84, -0.25, 0.78, -0.92, 0.5, -1.22);
  rightWing.bezierCurveTo(0.32, -1.42, 0.12, -1.48, 0.05, -1.5);
  rightWing.lineTo(0.05, 0.08);
  const wingOpts = extrudeBase(0.34, 0.14, 0.045);
  addPlate(rightWing, wingOpts, 0.08, 0.28);
  addPlate(mirrorShapeX(rightWing), wingOpts, 0.08, 0.28);

  // 2. PRONOTUM (sweeping dome collar above elytra)
  const collar = new THREE.Shape();
  collar.moveTo(-0.76, 0.24);
  collar.bezierCurveTo(-0.62, 0.86, -0.32, 1.0, 0, 1.0);
  collar.bezierCurveTo(0.32, 1.0, 0.62, 0.86, 0.76, 0.24);
  collar.bezierCurveTo(0.45, 0.44, 0.22, 0.36, 0.0, 0.05);
  collar.bezierCurveTo(-0.22, 0.36, -0.45, 0.44, -0.76, 0.24);
  collar.closePath();
  addPlate(collar, extrudeBase(0.36, 0.15, 0.045), 0.1, 0.32);

  // 3. HEAD DOME (compact upper carapace)
  const head = new THREE.Shape();
  head.moveTo(-0.38, 1.02);
  head.bezierCurveTo(-0.28, 1.24, -0.14, 1.32, 0, 1.32);
  head.bezierCurveTo(0.14, 1.32, 0.28, 1.24, 0.38, 1.02);
  head.bezierCurveTo(0.18, 1.1, -0.18, 1.1, -0.38, 1.02);
  head.closePath();
  addPlate(head, extrudeBase(0.28, 0.1, 0.03), 0.06, 0.22);

  // 4. TWIN CROWN MANDIBLES (top triangular facets)
  const rightCrown = new THREE.Shape();
  rightCrown.moveTo(0.04, 1.34);
  rightCrown.lineTo(0.32, 1.28);
  rightCrown.lineTo(0.16, 1.56);
  rightCrown.closePath();
  const crownOpts = extrudeBase(0.22, 0.075, 0.02);
  addPlate(rightCrown, crownOpts, 0.04, 0.12);
  addPlate(mirrorShapeX(rightCrown), crownOpts, 0.04, 0.12);

  // 5. TOP CRESCENT ANTENNAE / FORELEGS (right + mirrored left)
  const topLeg = new THREE.Shape();
  topLeg.moveTo(0.36, 1.62);
  topLeg.bezierCurveTo(0.92, 1.58, 1.34, 1.18, 1.34, 0.68);
  topLeg.bezierCurveTo(1.34, 0.44, 1.24, 0.3, 1.08, 0.24);
  topLeg.bezierCurveTo(1.06, 0.56, 1.0, 0.94, 0.78, 1.24);
  topLeg.bezierCurveTo(0.62, 1.44, 0.46, 1.56, 0.36, 1.62);
  topLeg.closePath();
  const legOpts = extrudeBase(0.2, 0.065, 0.022);
  addPlate(topLeg, legOpts, -0.02, 0.14);
  addPlate(mirrorShapeX(topLeg), legOpts, -0.02, 0.14);

  // 6. MIDDLE SWEPT-BACK LEGS (right + mirrored left)
  const midLeg = new THREE.Shape();
  midLeg.moveTo(0.84, 0.22);
  midLeg.bezierCurveTo(1.22, 0.18, 1.52, -0.1, 1.56, -0.58);
  midLeg.bezierCurveTo(1.38, -0.26, 1.16, -0.08, 0.88, -0.02);
  midLeg.bezierCurveTo(0.86, 0.06, 0.85, 0.14, 0.84, 0.22);
  midLeg.closePath();
  addPlate(midLeg, extrudeBase(0.18, 0.06, 0.02), -0.06, 0.12);
  addPlate(mirrorShapeX(midLeg), extrudeBase(0.18, 0.06, 0.02), -0.06, 0.12);

  // 7. LOWER THICK HIND-LEGS (right + mirrored left)
  const lowLeg = new THREE.Shape();
  lowLeg.moveTo(0.92, -0.16);
  lowLeg.bezierCurveTo(1.28, -0.34, 1.38, -0.82, 1.14, -1.24);
  lowLeg.bezierCurveTo(0.96, -1.5, 0.72, -1.62, 0.46, -1.64);
  lowLeg.bezierCurveTo(0.76, -1.42, 0.92, -1.08, 0.92, -0.74);
  lowLeg.bezierCurveTo(0.92, -0.48, 0.9, -0.3, 0.92, -0.16);
  lowLeg.closePath();
  const lowLegOpts = extrudeBase(0.22, 0.075, 0.025);
  addPlate(lowLeg, lowLegOpts, -0.03, 0.16);
  addPlate(mirrorShapeX(lowLeg), lowLegOpts, -0.03, 0.16);

  // 8. INNER GLOWING CORE BACKPLATE (makes crevices glow like scarab-3d-blue.jpg)
  const coreShape = new THREE.Shape();
  coreShape.moveTo(0, 1.24);
  coreShape.bezierCurveTo(0.58, 1.12, 0.74, 0.34, 0.7, -0.35);
  coreShape.bezierCurveTo(0.66, -1.0, 0.34, -1.36, 0, -1.42);
  coreShape.bezierCurveTo(-0.34, -1.36, -0.66, -1.0, -0.7, -0.35);
  coreShape.bezierCurveTo(-0.74, 0.34, -0.58, 1.12, 0, 1.24);
  coreShape.closePath();
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.02,
    bevelThickness: 0.03,
  });
  coreGeo.translate(0, 0, -0.08);
  const coreMesh = new THREE.Mesh(coreGeo, seamMaterial);
  coreMesh.position.z = 0.01;
  coreMesh.layers.set(LAYERS.ENTIRE_SCENE);
  group.add(coreMesh);
  geometries.push(coreGeo);

  // Scale to fit CONFIG.planetRadius (~1.95)
  const box = new THREE.Box3().setFromObject(group);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z);
  const scaleFactor = (CONFIG.planetRadius * 1.92) / (maxDim || 1);
  group.scale.setScalar(scaleFactor);
  group.position.set(-center.x * scaleFactor, -center.y * scaleFactor, -center.z * scaleFactor);

  return { group, plateMeshes, geometries };
}

/**
 * Samples N radar-ping marker positions across the front & back surfaces of the
 * 3D Scarab plate meshes so golden pings pulse across the scarab's armor.
 */
function sampleScarabMarkers(
  plateMeshes: THREE.Mesh[],
  count: number
): { positions: Float32Array; seeds: Float32Array } {
  const candidates: THREE.Vector3[] = [];
  const v = new THREE.Vector3();

  for (const mesh of plateMeshes) {
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const step = Math.max(1, Math.floor(pos.count / 80));
    for (let i = 0; i < pos.count; i += step) {
      v.fromBufferAttribute(pos, i);
      // Lift slightly outward along Z & normalize slightly away from center
      v.z += v.z >= 0 ? 0.06 : -0.06;
      v.add(mesh.position);
      candidates.push(v.clone());
    }
  }

  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const pick =
      candidates.length > 0
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : new THREE.Vector3(0, 0, 0.2);
    positions[i * 3] = pick.x;
    positions[i * 3 + 1] = pick.y;
    positions[i * 3 + 2] = pick.z;
    seeds[i] = Math.random();
  }

  return { positions, seeds };
}

export function ScarabPlanetCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Renderer (exact Three.js r0.143 WebGL1Renderer setup)
    const renderer = new THREE.WebGL1Renderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.VSMShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 200);
    camera.position.set(0, 0, 8);
    camera.layers.enable(LAYERS.TORUS_SCENE);
    camera.layers.enable(LAYERS.BLOOM_SCENE);
    camera.layers.enable(LAYERS.ENTIRE_SCENE);
    scene.add(camera);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    ambientLight.layers.set(LAYERS.ENTIRE_SCENE);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(0, 10, 2);
    dirLight.layers.set(LAYERS.ENTIRE_SCENE);
    scene.add(dirLight);

    // Subtle rim backlight for depth
    const backLight = new THREE.DirectionalLight(0x3ce7ff, 1.15);
    backLight.position.set(-6, -3, -8);
    backLight.layers.set(LAYERS.ENTIRE_SCENE);
    scene.add(backLight);

    // Dummy 1x1 black halo texture so WebGL1 has no unbound sampler warning
    const haloData = new Uint8Array([0, 0, 0, 255]);
    const haloTexture = new THREE.DataTexture(haloData, 1, 1, THREE.RGBAFormat);
    haloTexture.needsUpdate = true;

    // Three composers — exact Ascend pipeline
    const torusComposer = new EffectComposer(renderer);
    torusComposer.renderToScreen = false;
    torusComposer.addPass(new RenderPass(scene, camera));
    torusComposer.addPass(new ShaderPass(GammaCorrectionShader));
    torusComposer.addPass(
      new UnrealBloomPass(new THREE.Vector2(width, height), 0.22, 0.2, 0)
    );
    torusComposer.addPass(new ShaderPass(CopyShader));

    const bloomComposer = new EffectComposer(renderer);
    bloomComposer.renderToScreen = false;
    bloomComposer.addPass(new RenderPass(scene, camera));
    bloomComposer.addPass(
      new UnrealBloomPass(new THREE.Vector2(width, height), 0.5, 0.6, 0)
    );
    bloomComposer.addPass(new ShaderPass(GammaCorrectionShader));

    const FinalPass = {
      uniforms: {
        iTime: { value: 0 },
        tDiffuse: { value: null },
        torusTexture: { value: null },
        bloomTexture: { value: null },
        haloTexture: { value: haloTexture },
        uBg: { value: hexToVec3(CONFIG.bgColor) },
        uFlameA: { value: hexToVec3(CONFIG.flameColor) },
        uFlameB: { value: hexToVec3(CONFIG.flameColor2) },
        uFlameAmt: { value: CONFIG.flameAmt },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
      fragmentShader: `
        uniform float iTime; uniform sampler2D tDiffuse; uniform sampler2D bloomTexture; uniform sampler2D torusTexture; uniform sampler2D haloTexture;
        uniform vec3 uBg; uniform vec3 uFlameA; uniform vec3 uFlameB; uniform float uFlameAmt;
        varying vec2 vUv;
        vec3 warp3d(vec3 pos, float t){ float curv=.8,a=1.9,b=0.7; pos*=2.;
          pos.x+=curv*sin(t+a*pos.y)+t*b; pos.y+=curv*cos(t+a*pos.x);
          pos.y+=curv*sin(t+a*pos.z)+t*b; pos.z+=curv*cos(t+a*pos.y);
          pos.z+=curv*sin(t+a*pos.x)+t*b; pos.x+=curv*cos(t+a*pos.z);
          return 0.5+0.5*cos(pos.xyz+vec3(1,2,4)); }
        void main(){
          vec2 uv = 2.*vUv - 1.;
          vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime*1.5), vec3(1.5));
          vec3 flame = 1.5*uFlameA*w.x; flame*=w.y; flame += uFlameB*w.z;
          flame *= smoothstep(0.25, 1., abs(uv.y));
          float md = smoothstep(-0.7, 1., -uv.y*uv.x); flame *= md*md;
          vec3 bg = uBg * (1.0 - 0.4 * length(uv));
          vec3 halo = texture2D(haloTexture, vUv).xyz;
          gl_FragColor = vec4(bg + flame*uFlameAmt + texture2D(bloomTexture, vUv).xyz + texture2D(torusTexture, vUv).xyz + texture2D(tDiffuse, vUv).xyz + halo, 1.);
        }`,
    };

    const finalPass = new ShaderPass(FinalPass);
    finalPass.uniforms.bloomTexture.value = bloomComposer.renderTarget1.texture;
    finalPass.uniforms.torusTexture.value = torusComposer.renderTarget1.texture;

    const finalComposer = new EffectComposer(renderer);
    finalComposer.addPass(new RenderPass(scene, camera));
    finalComposer.addPass(finalPass);

    // Controls (disabled so pointer/scroll always passes through)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enabled = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = CONFIG.autoRotate;
    controls.minDistance = 3.5;
    controls.maxDistance = 16;
    controls.target.set(0, 0, 0);

    // Scene hierarchy
    const getSizeScale = () => {
      const w = window.innerWidth;
      if (w >= 1024) return 1;
      if (w < 640) return clamp(w / 1000, 0.38, 0.58);
      return clamp(w / 1024, 0.58, 1);
    };
    const getTargetY = (p: number, sizeScale: number) => {
      const rawY = sample(STOPS_Y, p);
      if (sizeScale >= 1 || rawY >= 0) return rawY;
      // Keep the smaller mobile Scarab visible right below the hero pills
      const mobileHeroY = -2.45;
      const blend = clamp(sizeScale / 1, 0, 1);
      return mobileHeroY + (rawY - mobileHeroY) * blend;
    };
    const initialSizeScale = getSizeScale();
    const initialY = getTargetY(0, initialSizeScale);

    const worldGroup = new THREE.Group();
    worldGroup.position.set(STOPS_X[0].v, initialY, 0);
    worldGroup.scale.setScalar(STOPS_S[0].v * initialSizeScale);
    scene.add(worldGroup);

    const planetGroup = new THREE.Group();
    planetGroup.rotation.z = CONFIG.tilt;
    worldGroup.add(planetGroup);

    const cloudGroup = new THREE.Group();
    cloudGroup.rotation.z = CONFIG.tilt;
    worldGroup.add(cloudGroup);

    // Shared animation times
    const planetTime = { value: 0 };
    const cloudTime = { value: 0 };
    const starTime = { value: 0 };
    const markerTime = { value: 0 };

    // Procedural Scarab textures
    const { albedo: scarabAlbedo, nightLights: scarabNightLights } =
      createScarabTexture();
    const cloudTex = createProceduralCloudTexture();

    // Scarab plate material with verbatim planet shader logic injected
    const scarabMaterial = new THREE.MeshStandardMaterial({
      map: scarabAlbedo,
      color: new THREE.Color("#00aaff"),
      metalness: 0,
      roughness: 1,
      envMapIntensity: 0,
    });

    scarabMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.time = planetTime;
      shader.uniforms.noiseScale = { value: 30 };
      shader.uniforms.speedX = { value: 1.5 };
      shader.uniforms.speedY = { value: 2.0 };
      shader.uniforms.speedZ = { value: 2.5 };
      shader.uniforms.rimColor = { value: hexToVec3(CONFIG.rimColor) };
      shader.uniforms.rimPower = { value: CONFIG.rimPower };
      shader.uniforms.nightBlendTexture = { value: scarabNightLights };
      shader.uniforms.nightLights = { value: CONFIG.nightLights };
      shader.uniforms.terrainDepth = { value: CONFIG.terrainDepth };
      shader.uniforms.terrainShade = { value: CONFIG.terrainShade };
      shader.uniforms.oceanGlint = { value: CONFIG.oceanGlint };
      shader.uniforms.oceanDeep = { value: CONFIG.oceanDeep };
      shader.uniforms.oceanFlow = { value: CONFIG.oceanFlow };
      shader.uniforms.oceanFlowSpeed = { value: CONFIG.oceanFlowSpeed };
      shader.uniforms.oceanFlowScale = { value: CONFIG.oceanFlowScale };

      shader.vertexShader =
        `varying vec2 vCustomUv;\n` +
        shader.vertexShader.replace(
          "void main() {",
          "void main() {\n  vCustomUv = uv;"
        );

      shader.fragmentShader =
        `
        uniform float time;
        uniform float noiseScale;
        uniform float speedX;
        uniform float speedY;
        uniform float speedZ;
        uniform vec3 rimColor;
        uniform float rimPower;
        uniform sampler2D nightBlendTexture;
        uniform float nightLights;
        uniform float terrainDepth;
        uniform float terrainShade;
        uniform float oceanGlint;
        uniform float oceanDeep;
        uniform float oceanFlow;
        uniform float oceanFlowSpeed;
        uniform float oceanFlowScale;
        varying vec2 vCustomUv;
        ${SNOISE}
        ` +
        shader.fragmentShader.replace(
          "#include <dithering_fragment>",
          `
          #include <dithering_fragment>
          vec3 normalizedNormal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          float rim = 1.0 - max(dot(viewDir, normalizedNormal), 0.0);
          rim = pow(rim, rimPower); rim = pow(rim, 1.5); rim *= 0.7;
          vec3 currentColor = gl_FragColor.rgb;
          float blueDom = currentColor.b - max(currentColor.r, currentColor.g);
          float waterMask = clamp(smoothstep(-0.005, 0.03, blueDom), 0.0, 1.0);
          float shimmer = snoise(vec3(vCustomUv.x * noiseScale + time * speedX, vCustomUv.y * noiseScale - time * speedY, time * speedZ));
          gl_FragColor.rgb += waterMask * shimmer * 0.025;
          float fT = time * oceanFlowSpeed * 4.0;
          float fS = 4.0 * oceanFlowScale;
          float warp = snoise(vec3(vCustomUv.x * fS - fT * 0.5, vCustomUv.y * fS + fT * 0.4, fT * 0.5));
          float flow = snoise(vec3(vCustomUv.x * fS * 2.0 + fT * 0.6 + warp, vCustomUv.y * fS * 2.0 - fT * 0.5, fT * 0.7));
          flow = warp * 0.6 + flow * 0.4;
          gl_FragColor.rgb += waterMask * flow * 0.12 * oceanFlow;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.01, 0.06, 0.16), waterMask * oceanDeep);
          vec3 finalColor = mix(gl_FragColor.rgb, rimColor, rim);
          gl_FragColor = vec4(finalColor, 1.0);
          vec3 surfPos = -vViewPosition;
          float terrH = dot(texture2D(map, vCustomUv).rgb, vec3(0.299, 0.587, 0.114));
          vec3 sigX = dFdx(surfPos), sigY = dFdy(surfPos);
          vec3 vR1 = cross(sigY, normalizedNormal), vR2 = cross(normalizedNormal, sigX);
          float fDet = dot(sigX, vR1);
          vec3 vGrad = sign(fDet) * (dFdx(terrH) * vR1 + dFdy(terrH) * vR2);
          vec3 bumpedNormal = normalize(abs(fDet) * normalizedNormal - terrainDepth * vGrad);
          vec3 shadeNormal = mix(bumpedNormal, normalizedNormal, waterMask);
          vec3 cityLights = texture2D(nightBlendTexture, vCustomUv).rgb * gl_FragColor.rgb * nightLights * 0.45;
          vec3 viewSunDir = normalize(vec3(-0.9, 0.18, 0.4));
          float ndl = dot(normalizedNormal, viewSunDir);
          float dayAmt = smoothstep(-0.05, 0.35, ndl);
          float relief = dot(shadeNormal, viewSunDir) - ndl;
          gl_FragColor.rgb *= clamp(1.0 + relief * terrainShade * dayAmt, 0.55, 1.6);
          float nightFactor  = smoothstep(0.18, -0.30, ndl);
          float lightsFactor = smoothstep(0.30, -0.35, ndl);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.14, nightFactor);
          gl_FragColor.rgb += cityLights * lightsFactor;
          vec3 halfDir = normalize(viewSunDir + viewDir);
          float ripple = snoise(vec3(vCustomUv * 240.0, time * 4.0));
          float ndh = max(dot(normalizedNormal, halfDir) + ripple * 0.02, 0.0);
          float glint = pow(ndh, 140.0);
          gl_FragColor.rgb += glint * waterMask * dayAmt * oceanGlint * vec3(1.0, 0.97, 0.88);
          `
        );
    };

    // Inner glowing cyan core material for the scarab's seams
    const seamMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#3ce7ff"),
    });

    // Build the 3D Scarab solid!
    const {
      group: scarabGroup,
      plateMeshes,
      geometries: scarabGeos,
    } = buildScarabSolid(scarabMaterial, seamMaterial);
    planetGroup.add(scarabGroup);

    // Atmosphere halo glow (additive billboard plane)
    const glowGeo = new THREE.PlaneGeometry(2, 2);
    const glowMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uGlow: { value: hexToVec3(CONFIG.glowColor) },
        uIntensity: { value: CONFIG.glowIntensity },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 uGlow; uniform float uIntensity; varying vec2 vUv;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float a = pow(clamp(1.0 - d, 0.0, 1.0), 2.2);
          gl_FragColor = vec4(uGlow * a * uIntensity, a);
        }`,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    glowMesh.scale.setScalar(CONFIG.planetRadius * 2.3);
    glowMesh.layers.set(LAYERS.ENTIRE_SCENE);
    worldGroup.add(glowMesh);

    // 3 Cloud shells orbiting softly around the Scarab
    const cloudConfigs = [
      {
        h: CONFIG.cloud1Height,
        o: CONFIG.cloud1Opacity,
        s: CONFIG.cloud1Spin,
        ry: 0.0,
        phase: 0.0,
      },
      {
        h: CONFIG.cloud2Height,
        o: CONFIG.cloud2Opacity,
        s: CONFIG.cloud2Spin,
        ry: 2.2,
        phase: 13.0,
      },
      {
        h: CONFIG.cloud3Height,
        o: CONFIG.cloud3Opacity,
        s: CONFIG.cloud3Spin,
        ry: 4.3,
        phase: 27.0,
      },
    ];
    const cloudMeshes: { mesh: THREE.Mesh; spin: number }[] = [];
    const cloudGeos: THREE.BufferGeometry[] = [];
    const cloudMats: THREE.Material[] = [];

    for (const cfg of cloudConfigs) {
      const geo = new THREE.SphereGeometry(CONFIG.planetRadius * cfg.h, 48, 48);
      const mat = new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        depthWrite: false,
      });
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = cloudTime;
        shader.uniforms.noiseScale = { value: 20 };
        shader.uniforms.uSpeedX = { value: 1 };
        shader.uniforms.uSpeedY = { value: 2 };
        shader.uniforms.uSpeedZ = { value: 2 };
        shader.uniforms.uOpacity = { value: cfg.o * 0.42 };
        shader.uniforms.uPhase = { value: cfg.phase };
        shader.vertexShader =
          `varying vec2 vCloudUv;\n` +
          shader.vertexShader.replace(
            "void main() {",
            "void main() {\n  vCloudUv = uv;"
          );
        shader.fragmentShader =
          `
          uniform float uTime;
          uniform float noiseScale;
          uniform float uSpeedX;
          uniform float uSpeedY;
          uniform float uSpeedZ;
          uniform float uOpacity;
          uniform float uPhase;
          varying vec2 vCloudUv;
          ${SNOISE}
          ` +
          shader.fragmentShader.replace(
            "#include <dithering_fragment>",
            `
            #include <dithering_fragment>
            gl_FragColor.rgb = vec3(1.0);
            float cloudNoise = snoise(vec3(vCloudUv.x * noiseScale + uTime * uSpeedX + uPhase, vCloudUv.y * noiseScale - uTime * uSpeedY + uPhase, uTime * uSpeedZ + uPhase));
            float cloudNdv = max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0);
            float cloudEdge = pow(1.0 - cloudNdv, 3.0);
            float cloudMod = mix(cloudNoise, 1.0, cloudEdge);
            float cloudNdl = dot(normalize(vNormal), normalize(vec3(-0.9, 0.18, 0.4)));
            float cloudDay = 1.0 - smoothstep(0.30, -0.30, cloudNdl) * 0.9;
            gl_FragColor.a *= cloudMod * uOpacity * cloudDay;
            `
          );
      };
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.y = cfg.ry;
      mesh.renderOrder = 2;
      mesh.layers.set(LAYERS.ENTIRE_SCENE);
      cloudGroup.add(mesh);
      cloudMeshes.push({ mesh, spin: cfg.s });
      cloudGeos.push(geo);
      cloudMats.push(mat);
    }

    // Ambient atmosphere motes
    const resVec = new THREE.Vector2(width, height);
    const atmoGeo = new THREE.BufferGeometry();
    const atmoPos = new Float32Array(CONFIG.atmoCount * 3);
    const atmoSize = new Float32Array(CONFIG.atmoCount);
    const atmoSeed = new Float32Array(CONFIG.atmoCount);
    for (let i = 0; i < CONFIG.atmoCount; i++) {
      atmoPos[i * 3] = Math.random() * 2 - 1;
      atmoPos[i * 3 + 1] = Math.random() * 2 - 1;
      atmoPos[i * 3 + 2] = Math.random() * 2 - 1;
      atmoSize[i] = CONFIG.atmoSize * (0.4 + Math.random());
      atmoSeed[i] = Math.random() * Math.PI * 2;
    }
    atmoGeo.setAttribute("position", new THREE.BufferAttribute(atmoPos, 3));
    atmoGeo.setAttribute("size", new THREE.BufferAttribute(atmoSize, 1));
    atmoGeo.setAttribute("seed", new THREE.BufferAttribute(atmoSeed, 1));

    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: resVec },
        uColor: { value: hexToVec3(CONFIG.atmoColor) },
      },
      vertexShader: `
        attribute float size; attribute float seed; uniform float uTime; uniform vec2 uRes;
        varying float vA;
        vec3 warp(vec3 p, float t){ float c=0.9,a=1.9,b=0.02,s=0.05; p*=2.;
          p.x+=c*sin(s*t+a*p.y)+t*b; p.y+=c*cos(s*t+a*p.x); p.y+=c*sin(s*t+a*p.z)+t*b;
          p.z+=c*cos(s*t+a*p.y); p.z+=c*sin(s*t+a*p.x)+t*b; p.x+=c*cos(s*t+a*p.z);
          return cos(p+vec3(1,2,4)); }
        void main(){
          vec3 v = position*4.0 + warp(position, uTime)*1.2;
          vec4 mv = modelViewMatrix * vec4(v, 1.0);
          float r = length(v); float farF = 1.0 - smoothstep(5.0, 6.5, r); float nearF = smoothstep(0.0, 0.5, -mv.z);
          vA = farF * nearF;
          gl_PointSize = size * uRes.y / 900.0 / -mv.z; gl_PointSize = max(gl_PointSize, 1.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uColor; varying float vA;
        void main(){ vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
          float tex = smoothstep(0.5, 0.0, l); gl_FragColor = vec4(uColor * tex, tex * vA * 0.55); }`,
    });
    const atmoPoints = new THREE.Points(atmoGeo, atmoMat);
    atmoPoints.frustumCulled = false;
    atmoPoints.layers.set(LAYERS.ENTIRE_SCENE);
    atmoPoints.onBeforeRender = () => {
      const perf = performance.now() * 0.001;
      atmoMat.uniforms.uTime.value = perf * CONFIG.atmoSpeed * 8;
      finalPass.uniforms.iTime.value = perf;
      atmoPoints.position.copy(camera.position);
    };
    scene.add(atmoPoints);

    // Starfield on sphere r = 90
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(CONFIG.starCount * 3);
    const starSeed = new Float32Array(CONFIG.starCount);
    const starBright = new Float32Array(CONFIG.starCount);
    for (let i = 0; i < CONFIG.starCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const r = 90;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
      starSeed[i] = Math.random() * 100;
      starBright[i] = 0.35 + Math.random() * 0.65;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("seed", new THREE.BufferAttribute(starSeed, 1));
    starGeo.setAttribute("bright", new THREE.BufferAttribute(starBright, 1));
    const starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: starTime,
        uSize: { value: CONFIG.starSize },
        uFlicker: { value: CONFIG.starFlicker },
        uColor: { value: hexToVec3(CONFIG.starColor) },
        uRes: { value: resVec },
      },
      vertexShader: `
        attribute float seed; attribute float bright;
        uniform float uTime; uniform float uSize; uniform float uFlicker; uniform vec2 uRes;
        varying float vTw;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float tw = 0.6 + 0.4 * sin(uTime * uFlicker + seed);
          vTw = bright * tw;
          gl_PointSize = max(uSize * uRes.y / 900.0 * (90.0 / max(-mv.z, 1.0)), 1.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uColor; varying float vTw;
        void main(){
          vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
          float core = smoothstep(0.5, 0.0, l);
          gl_FragColor = vec4(uColor, core * vTw);
        }`,
    });
    const stars = new THREE.Points(starGeo, starMat);
    stars.frustumCulled = false;
    stars.layers.set(LAYERS.ENTIRE_SCENE);
    scene.add(stars);

    // Golden radar-ping markers distributed across the Scarab plates
    const { positions: markerPositions, seeds: markerSeeds } =
      sampleScarabMarkers(plateMeshes, CONFIG.markerCount);
    const markerGeo = new THREE.BufferGeometry();
    markerGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(markerPositions, 3)
    );
    markerGeo.setAttribute("seed", new THREE.BufferAttribute(markerSeeds, 1));
    const markerMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: markerTime,
        uColor: { value: hexToVec3(CONFIG.markerColor) },
        uSize: { value: CONFIG.markerSize },
        uSpeed: { value: CONFIG.markerSpeed },
        uRes: { value: resVec },
      },
      vertexShader: `
        attribute float seed; uniform float uSize; uniform vec2 uRes;
        varying float vSeed; varying float vFade;
        void main(){
          vSeed = seed;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 vn = normalize(normalMatrix * normalize(position));
          vec3 vd = normalize(-mv.xyz);
          vFade = smoothstep(0.1, 0.45, abs(dot(vn, vd)));
          gl_PointSize = max(uSize * uRes.y / 900.0 * (7.0 / max(-mv.z, 1.0)), 2.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uColor; uniform float uTime; uniform float uSpeed;
        varying float vSeed; varying float vFade;
        void main(){
          if (vFade <= 0.001) discard;
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p) * 2.0;
          if (d > 1.0) discard;
          float core = smoothstep(0.30, 0.0, d) * 1.2;
          float ph = fract(uTime * uSpeed + vSeed);
          float ring = smoothstep(0.07, 0.0, abs(d - ph)) * (1.0 - ph);
          gl_FragColor = vec4(uColor, clamp(core + ring, 0.0, 1.0) * vFade);
        }`,
    });
    const markers = new THREE.Points(markerGeo, markerMat);
    markers.layers.set(LAYERS.ENTIRE_SCENE);
    scarabGroup.add(markers);

    // Resize handler
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      torusComposer.setPixelRatio(pr);
      torusComposer.setSize(w, h);
      bloomComposer.setPixelRatio(pr);
      bloomComposer.setSize(w, h);
      finalComposer.setPixelRatio(pr);
      finalComposer.setSize(w, h);
      resVec.set(w, h);
    };
    window.addEventListener("resize", onResize);

    // Scroll choreography state
    let footerEl: HTMLElement | null = document.querySelector("footer");
    let ctaEl: HTMLElement | null = document.getElementById("cta");
    let curP = 0;
    let curX = STOPS_X[0].v;
    let curY = initialY;
    let curS = STOPS_S[0].v * initialSizeScale;
    let spinPhase = 0;
    let entryElapsed = prefersReduced ? ENTRY_DUR : 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      planetTime.value += dt / 12;
      cloudTime.value += dt / 20;
      starTime.value += dt;
      markerTime.value += dt;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const pTarget = clamp(window.scrollY / maxScroll, 0, 1);
      curP += (pTarget - curP) * Math.min(1, dt * 4.5);

      const sideScale = clamp(window.innerWidth / 1200, 0.5, 1);
      const sizeScale = getSizeScale();
      const targetY = getTargetY(curP, sizeScale);
      const k = Math.min(1, dt * 3.2);
      curX += (sample(STOPS_X, curP) * sideScale - curX) * k;
      curY += (targetY - curY) * k;
      curS += (sample(STOPS_S, curP) * sizeScale - curS) * k;

      let entryY = 0;
      if (entryElapsed < ENTRY_DUR) {
        entryElapsed = Math.min(entryElapsed + dt, ENTRY_DUR);
        const t = entryElapsed / ENTRY_DUR;
        const ease = 1 - Math.pow(1 - t, 3);
        entryY = ENTRY_START_Y * (1 - ease);
      }

      worldGroup.position.set(curX, curY + entryY, 0);
      worldGroup.scale.setScalar(curS);

      // Smoothly fade out the Scarab canvas before it reaches the footer
      if (!footerEl) footerEl = document.querySelector("footer");
      if (!ctaEl) ctaEl = document.getElementById("cta");
      const vh = window.innerHeight || 1;
      const boundaryTop = footerEl
        ? footerEl.getBoundingClientRect().top
        : ctaEl
          ? ctaEl.getBoundingClientRect().bottom
          : vh * 2;
      const fadeStart = vh * 1.45;
      const fadeEnd = vh * 1.02;
      const targetOpacity = clamp(
        (boundaryTop - fadeEnd) / Math.max(fadeStart - fadeEnd, 1),
        0,
        1
      );
      canvas.style.opacity = targetOpacity.toFixed(3);
      const isCanvasHidden = targetOpacity <= 0.005;
      canvas.style.visibility = isCanvasHidden ? "hidden" : "visible";

      spinPhase += dt * CONFIG.spin;
      planetGroup.rotation.y =
        CONFIG.initRotation + spinPhase + curP * Math.PI * 1.6;

      for (const c of cloudMeshes) {
        c.mesh.rotation.y += dt * c.spin;
      }

      if (!isCanvasHidden) {
        glowMesh.quaternion.copy(camera.quaternion);
        controls.update();

        camera.layers.set(LAYERS.TORUS_SCENE);
        torusComposer.render();
        camera.layers.set(LAYERS.BLOOM_SCENE);
        bloomComposer.render();
        camera.layers.set(LAYERS.ENTIRE_SCENE);
        finalComposer.render();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      scarabGeos.forEach((g) => g.dispose());
      cloudGeos.forEach((g) => g.dispose());
      cloudMats.forEach((m) => m.dispose());
      scarabMaterial.dispose();
      seamMaterial.dispose();
      scarabAlbedo.dispose();
      scarabNightLights.dispose();
      cloudTex.dispose();
      haloTexture.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      markerGeo.dispose();
      markerMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="planet-canvas" aria-hidden="true" />;
}
