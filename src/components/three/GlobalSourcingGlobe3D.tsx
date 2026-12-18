"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { GLOBAL_HUBS, type GlobalHub } from "@/lib/data";

interface GlobalSourcingGlobe3DProps {
  activeHub: GlobalHub;
  onSelectHub: (hub: GlobalHub) => void;
}

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// High-detail geographic continent polygons (equirectangular [lng, lat])
const WORLD_CONTINENTS: [number, number][][] = [
  // Europe (Iberia, France, Italy boot, Balkans, Greece, Central & Eastern Europe)
  [
    [-9.2, 37.0], [-9.4, 41.9], [-8.8, 43.4], [-1.8, 43.4], [-1.3, 45.8], [-4.8, 48.4],
    [1.6, 51.0], [5.2, 53.3], [8.5, 54.0], [8.4, 57.1], [10.6, 57.7], [11.9, 55.2],
    [14.2, 54.0], [19.0, 54.6], [21.1, 56.4], [24.2, 59.4], [28.6, 60.2], [29.8, 63.0],
    [25.2, 65.8], [20.5, 68.8], [29.0, 70.8], [39.5, 68.5], [44.5, 66.5], [58.0, 68.5],
    [60.0, 54.0], [49.0, 47.0], [40.0, 46.8], [36.5, 45.0], [33.5, 44.5], [29.0, 45.0],
    [27.8, 41.4], [26.2, 40.6], [23.8, 38.0], [22.4, 36.5], [20.5, 39.2], [19.4, 41.8],
    [14.0, 45.5], [12.3, 45.4], [13.8, 43.4], [16.5, 41.2], [18.5, 40.2], [16.0, 38.0],
    [15.6, 38.2], [14.2, 40.8], [11.5, 42.6], [8.9, 44.4], [5.4, 43.3], [3.2, 42.4],
    [0.1, 39.0], [-2.1, 36.7], [-5.5, 36.0], [-7.5, 37.1],
  ],
  // Scandinavia (Norway & Sweden)
  [
    [5.2, 59.0], [5.0, 62.0], [9.5, 64.0], [14.5, 67.5], [20.0, 69.8], [28.5, 70.9],
    [29.5, 66.0], [24.5, 65.5], [21.2, 63.6], [17.8, 60.5], [18.5, 59.2], [16.0, 56.2],
    [12.9, 55.4], [11.2, 58.6], [10.6, 59.9], [7.8, 58.0],
  ],
  // Great Britain
  [[-5.6, 50.1], [-4.8, 51.6], [-3.2, 53.4], [-4.9, 55.0], [-5.8, 57.6], [-3.1, 58.6], [-1.8, 57.6], [-2.0, 55.8], [0.1, 53.5], [1.7, 52.6], [1.3, 51.1], [-2.0, 50.6]],
  // Ireland
  [[-10.2, 51.8], [-9.9, 53.5], [-8.0, 55.2], [-6.0, 55.1], [-6.1, 52.3], [-8.4, 51.6]],
  // Iceland
  [[-24.2, 64.0], [-22.8, 66.2], [-15.2, 66.4], [-13.6, 65.0], [-18.5, 63.5]],
  // Sicily & Sardinia
  [[12.5, 37.9], [15.6, 38.2], [15.1, 36.7], [12.8, 37.4]],
  [[8.2, 41.1], [9.7, 41.2], [9.5, 39.0], [8.3, 39.1]],
  // Africa
  [
    [-17.5, 14.7], [-16.6, 20.8], [-13.2, 27.6], [-9.7, 30.4], [-5.8, 35.8], [3.0, 36.8],
    [10.8, 37.1], [11.5, 33.1], [15.1, 32.3], [20.1, 32.1], [25.1, 31.6], [32.3, 31.3],
    [34.8, 27.9], [37.4, 21.4], [43.3, 12.6], [51.3, 11.9], [49.0, 6.2], [41.5, -1.5],
    [39.5, -6.8], [40.5, -11.0], [40.6, -15.2], [35.0, -20.0], [32.9, -26.0], [28.0, -33.0],
    [20.0, -34.8], [18.3, -34.0], [16.5, -28.6], [14.5, -22.5], [11.8, -16.8], [13.2, -9.0],
    [12.0, -5.0], [9.2, 0.5], [9.6, 4.0], [5.0, 4.4], [1.2, 6.1], [-3.8, 5.2], [-7.8, 4.4],
    [-13.3, 8.5], [-16.5, 12.3],
  ],
  // Madagascar
  [[49.3, -12.0], [50.4, -15.3], [47.2, -25.1], [44.2, -25.1], [43.4, -20.5], [46.5, -15.5]],
  // Arabian Peninsula & Levant & Turkey
  [
    [26.2, 39.9], [29.0, 41.3], [36.0, 42.0], [41.5, 41.5], [44.5, 40.0], [48.5, 38.5],
    [49.5, 30.0], [51.2, 26.2], [56.3, 26.1], [59.8, 22.5], [58.0, 20.0], [53.2, 16.6],
    [45.0, 12.8], [43.3, 12.6], [41.5, 17.5], [39.0, 21.5], [35.0, 29.5], [34.5, 31.6],
    [35.9, 35.8], [35.5, 36.8], [32.0, 36.2], [27.3, 36.8],
  ],
  // Asia, India, China & Mainland Southeast Asia
  [
    [44.5, 40.0], [49.0, 47.0], [60.0, 54.0], [58.0, 68.5], [72.0, 72.5], [95.0, 74.0],
    [118.0, 73.5], [142.0, 71.5], [170.0, 68.0], [174.0, 63.0], [162.0, 58.0], [156.0, 51.5],
    [142.0, 54.0], [140.5, 46.5], [135.5, 43.2], [131.0, 42.5], [129.2, 35.1], [126.2, 34.8],
    [125.0, 39.8], [121.8, 39.0], [122.4, 37.2], [119.5, 34.8], [121.8, 31.0], [120.5, 27.0],
    [117.5, 23.6], [114.2, 22.2], [110.2, 20.3], [108.5, 21.5], [106.0, 18.2], [109.2, 13.8],
    [108.9, 10.6], [105.0, 8.7], [103.5, 11.4], [100.5, 13.5], [100.2, 9.0], [102.2, 6.2],
    [104.2, 1.3], [101.3, 2.8], [99.8, 6.4], [98.4, 9.8], [97.6, 16.5], [94.3, 16.0],
    [92.3, 21.0], [89.0, 21.8], [86.8, 20.5], [84.8, 19.2], [80.3, 13.1], [79.8, 9.2],
    [77.5, 8.1], [75.0, 12.8], [72.8, 19.0], [72.1, 21.6], [69.0, 22.4], [67.0, 24.9],
    [61.5, 25.2], [56.5, 27.1], [51.0, 29.0], [49.5, 30.0], [48.5, 38.5],
  ],
  // Sri Lanka
  [[80.0, 9.7], [81.8, 7.6], [80.6, 6.0], [79.8, 7.2]],
  // Japan
  [[130.3, 31.2], [131.5, 33.4], [135.5, 34.2], [139.8, 35.4], [141.5, 39.8], [145.5, 43.8], [141.8, 45.3], [140.0, 41.2], [137.0, 37.2], [131.0, 34.1]],
  // Taiwan
  [[120.2, 22.1], [121.6, 25.2], [121.9, 24.5], [120.9, 22.0]],
  // Philippines
  [[120.2, 18.4], [122.4, 18.2], [124.2, 13.0], [126.3, 7.2], [122.2, 6.9], [120.0, 14.2]],
  // Sumatra, Java, Borneo, Sulawesi
  [[95.3, 5.5], [98.5, 3.6], [105.8, -5.8], [104.2, -5.9], [97.4, 1.8]],
  [[105.5, -6.1], [114.4, -7.8], [114.2, -8.7], [106.4, -7.4]],
  [[109.0, 1.5], [117.6, 6.9], [119.0, 4.8], [116.2, -3.9], [111.5, -3.3]],
  [[119.0, 0.8], [125.0, 1.5], [122.6, -4.8], [119.4, -5.4]],
  // New Guinea
  [[131.0, -1.3], [141.0, -2.6], [150.5, -10.2], [147.2, -9.5], [138.0, -8.0], [132.5, -3.5]],
  // Australia & Tasmania
  [
    [114.2, -21.8], [122.2, -17.9], [130.8, -12.4], [136.8, -12.3], [136.0, -15.5],
    [141.5, -16.5], [142.5, -10.8], [145.6, -15.8], [150.5, -22.5], [153.6, -28.2],
    [151.2, -34.0], [149.8, -37.5], [144.8, -38.3], [138.5, -35.6], [135.5, -34.8],
    [131.0, -31.8], [122.0, -34.0], [115.1, -34.3], [113.5, -26.2],
  ],
  [[144.8, -40.7], [148.3, -40.9], [147.0, -43.5], [145.3, -42.5]],
  // New Zealand
  [[172.8, -34.5], [178.4, -37.7], [175.4, -41.4], [173.8, -39.2]],
  [[170.5, -41.0], [174.1, -41.5], [169.0, -46.5], [166.5, -45.8]],
  // Greenland
  [[-52.0, 60.0], [-42.5, 60.2], [-34.0, 68.0], [-20.0, 74.5], [-18.0, 81.5], [-36.0, 83.2], [-56.0, 81.5], [-70.0, 77.0], [-56.0, 72.5], [-53.0, 66.5]],
  // North & Central America
  [
    [-166.0, 60.0], [-164.0, 66.0], [-156.5, 71.3], [-136.0, 69.2], [-115.0, 68.8],
    [-94.0, 68.5], [-81.0, 64.0], [-78.5, 58.0], [-65.0, 60.2], [-55.5, 52.0],
    [-60.0, 46.5], [-66.5, 44.8], [-70.0, 41.8], [-74.0, 40.5], [-75.5, 35.2],
    [-80.2, 32.0], [-80.1, 25.8], [-82.5, 27.8], [-84.2, 30.0], [-90.0, 29.2],
    [-97.2, 26.0], [-96.0, 19.2], [-90.4, 21.2], [-87.0, 21.4], [-88.2, 16.0],
    [-83.2, 15.0], [-83.0, 10.0], [-78.0, 8.6], [-80.5, 7.6], [-85.5, 10.5],
    [-92.2, 14.5], [-100.0, 16.8], [-105.5, 20.5], [-110.0, 24.0], [-114.5, 31.2],
    [-117.2, 32.6], [-122.5, 37.8], [-124.5, 42.8], [-124.5, 48.4], [-130.5, 54.4],
    [-139.0, 59.5], [-151.0, 60.0], [-161.0, 56.0],
  ],
  // Cuba & Hispaniola
  [[-84.9, 21.9], [-79.5, 23.0], [-74.2, 20.2], [-77.5, 19.9], [-83.0, 22.0]],
  // South America
  [
    [-78.0, 8.6], [-75.5, 10.8], [-71.5, 12.1], [-62.0, 10.6], [-52.0, 4.5],
    [-49.5, 0.2], [-41.0, -2.8], [-35.0, -6.0], [-34.9, -8.5], [-38.8, -13.5],
    [-40.5, -21.5], [-43.2, -23.0], [-48.5, -26.5], [-53.5, -34.0], [-57.5, -38.5],
    [-64.0, -42.0], [-67.5, -48.5], [-68.5, -55.0], [-73.5, -53.5], [-74.8, -46.0],
    [-73.0, -37.0], [-71.5, -30.0], [-70.5, -18.5], [-76.5, -14.0], [-81.3, -4.8],
    [-79.8, 1.0], [-77.5, 5.2],
  ],
];

/**
 * Generates paired high-resolution (2048x1024) realistic Earth textures:
 * - Rich glossy azure/cobalt ocean + vibrant sunlit emerald-green continents (matching reference)
 * - Embossed coastline bump map so continents pop cleanly in 3D relief above the ocean
 * - Roughness map (glossy water vs matte-satin landmasses)
 */
function createRealisticEarthTextures(): {
  colorTex: THREE.CanvasTexture;
  bumpTex: THREE.CanvasTexture;
  roughTex: THREE.CanvasTexture;
} {
  const w = 2048;
  const h = 1024;

  const colCanvas = document.createElement("canvas");
  colCanvas.width = w;
  colCanvas.height = h;
  const ctx = colCanvas.getContext("2d")!;

  // Rich luminous ocean-blue gradient (matches reference blue sphere)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0.0, "#0b7ae8");
  oceanGrad.addColorStop(0.28, "#086bd8");
  oceanGrad.addColorStop(0.55, "#0659c2");
  oceanGrad.addColorStop(0.82, "#0442a0");
  oceanGrad.addColorStop(1.0, "#033380");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle translucent marine bathymetry bands & delicate latitude lines
  ctx.strokeStyle = "rgba(180, 224, 255, 0.08)";
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Paired bump & roughness canvases
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#181818";
  bCtx.fillRect(0, 0, w, h);

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext("2d")!;
  rCtx.fillStyle = "#3a3a3a"; // Glossy reflective ocean
  rCtx.fillRect(0, 0, w, h);

  const tracePoly = (target: CanvasRenderingContext2D, poly: [number, number][]) => {
    target.beginPath();
    poly.forEach(([lng, lat], i) => {
      const x = ((lng + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) target.moveTo(x, y);
      else target.lineTo(x, y);
    });
    target.closePath();
  };

  // Vibrant natural green gradient for continents (sunlit bright green -> rich emerald)
  const landGrad = ctx.createLinearGradient(0, 0, 0, h);
  landGrad.addColorStop(0.0, "#74eb6e");
  landGrad.addColorStop(0.35, "#5ce05c");
  landGrad.addColorStop(0.65, "#46c84f");
  landGrad.addColorStop(1.0, "#34aa44");

  for (const poly of WORLD_CONTINENTS) {
    // Soft coastal drop shadow on ocean just south-east of each landmass (gives crisp embossed look!)
    ctx.save();
    ctx.translate(3, 3);
    tracePoly(ctx, poly);
    ctx.fillStyle = "rgba(2, 34, 92, 0.42)";
    ctx.fill();
    ctx.restore();

    // Main vibrant emerald-green continent fill
    tracePoly(ctx, poly);
    ctx.fillStyle = landGrad;
    ctx.fill();

    // Crisp darker-emerald coastline rim
    ctx.strokeStyle = "rgba(26, 118, 48, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Raised elevation on bump map
    tracePoly(bCtx, poly);
    bCtx.fillStyle = "#e6e6e6";
    bCtx.fill();
    bCtx.strokeStyle = "#ffffff";
    bCtx.lineWidth = 2.5;
    bCtx.stroke();

    // Matte-satin land roughness
    tracePoly(rCtx, poly);
    rCtx.fillStyle = "#969696";
    rCtx.fill();
  }

  const colorTex = new THREE.CanvasTexture(colCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = 8;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.anisotropy = 4;

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.anisotropy = 4;

  return { colorTex, bumpTex, roughTex };
}

export function GlobalSourcingGlobe3D({ activeHub }: GlobalSourcingGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<((hub: GlobalHub) => void) | null>(null);
  const zoomApiRef = useRef<{ zoomIn: () => void; zoomOut: () => void; reset: () => void } | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [zoomFactor, setZoomFactor] = useState(1);

  useEffect(() => {
    focusRef.current?.(activeHub);
  }, [activeHub]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const initW = Math.max(240, container.clientWidth || 340);
    const initH = Math.max(300, container.clientHeight || 380);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      initW < 420 ? 39 : 34,
      initW / initH,
      0.1,
      40
    );
    const DEFAULT_DIST = 6.65;
    const MIN_DIST = 3.2;
    const MAX_DIST = 7.4;
    let targetDist = DEFAULT_DIST;
    let curDist = DEFAULT_DIST;
    camera.position.set(0, 0.08, DEFAULT_DIST);

    // Bright daylight studio illumination matching the sunlit realistic Earth reference
    scene.add(new THREE.HemisphereLight(0xffffff, 0x164a9a, 0.95));
    const key = new THREE.DirectionalLight(0xffffff, 1.85);
    key.position.set(4.5, 5.5, 6.2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x88ccff, 0.65);
    fill.position.set(-5.0, 2.0, 3.0);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0x52b6ff, 0.9);
    rim.position.set(-4.0, -2.5, -5.0);
    scene.add(rim);

    const globeGroup = new THREE.Group();
    globeGroup.position.y = 0.16;
    scene.add(globeGroup);

    const R = 1.62;
    const { colorTex, bumpTex, roughTex } = createRealisticEarthTextures();

    const sphereGeo = new THREE.SphereGeometry(R, 72, 56);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      map: colorTex,
      bumpMap: bumpTex,
      bumpScale: 0.032,
      roughnessMap: roughTex,
      roughness: 0.72,
      metalness: 0.04,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Soft sky-blue atmospheric Fresnel rim glow around the Earth
    const atmoGeo = new THREE.SphereGeometry(R * 1.032, 48, 36);
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      uniforms: {},
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float rim = pow(clamp(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.4);
          gl_FragColor = vec4(0.18, 0.62, 1.0, rim * 0.55);
        }
      `,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    atmoMesh.position.y = 0.16;
    scene.add(atmoMesh);

    // Pins & glowing trade arcs from India HQ to every global sourcing hub
    const india = GLOBAL_HUBS[0];
    const indiaVec = latLngToVec3(india.lat, india.lng, R + 0.024);

    const pinMeshes = new Map<string, THREE.Mesh>();
    const pulseRings = new Map<string, THREE.Mesh>();
    const travelers: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; speed: number; offset: number }[] = [];

    const pinGeo = new THREE.SphereGeometry(0.056, 16, 16);
    const ringGeo = new THREE.RingGeometry(0.072, 0.105, 28);
    const travGeo = new THREE.SphereGeometry(0.034, 12, 12);
    const travMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    GLOBAL_HUBS.forEach((hub, idx) => {
      const pos = latLngToVec3(hub.lat, hub.lng, R + 0.024);
      const isIndia = hub.id === "india";
      const pMat = new THREE.MeshStandardMaterial({
        color: isIndia ? 0xffd166 : 0xfff3cf,
        emissive: isIndia ? 0xf59e0b : 0xfbbf24,
        emissiveIntensity: isIndia ? 1.5 : 0.85,
        roughness: 0.2,
      });
      const pin = new THREE.Mesh(pinGeo, pMat);
      pin.position.copy(pos);
      if (isIndia) pin.scale.setScalar(1.38);
      globeGroup.add(pin);
      pinMeshes.set(hub.id, pin);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffd166,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isIndia ? 0.9 : 0.5,
      });
      const halo = new THREE.Mesh(ringGeo, haloMat);
      halo.position.copy(pos.clone().multiplyScalar(1.016));
      halo.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(halo);
      pulseRings.set(hub.id, halo);

      if (!isIndia) {
        const mid = indiaVec.clone().add(pos).multiplyScalar(0.5);
        const dist = indiaVec.distanceTo(pos);
        mid.normalize().multiplyScalar(R + 0.24 + dist * 0.26);
        const curve = new THREE.QuadraticBezierCurve3(indiaVec, mid, pos);
        const pts = curve.getPoints(48);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xffe082,
          transparent: true,
          opacity: 0.85,
        });
        globeGroup.add(new THREE.Line(lineGeo, lineMat));

        const trav = new THREE.Mesh(travGeo, travMat);
        globeGroup.add(trav);
        travelers.push({ mesh: trav, curve, speed: 0.22 + (idx % 3) * 0.05, offset: idx * 0.14 });
      }
    });

    const targetAnglesFor = (lat: number, lng: number) => {
      const rotY = ((-lng - 90) * Math.PI) / 180;
      const rotX = ((lat * Math.PI) / 180) * 0.68;
      return { rotX, rotY };
    };

    const initial = targetAnglesFor(activeHub.lat, activeHub.lng);
    let targetY = initial.rotY;
    let targetX = initial.rotX;
    let curY = targetY;
    let curX = targetX;
    let activeId = activeHub.id;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const pointers = new Map<number, { x: number; y: number }>();
    let pinchStartDist = 0;
    let pinchStartCam = DEFAULT_DIST;

    const updateZoomReadout = (d: number) => {
      setZoomFactor(Number((DEFAULT_DIST / d).toFixed(1)));
    };

    const clampDist = (d: number) => Math.max(MIN_DIST, Math.min(MAX_DIST, d));

    zoomApiRef.current = {
      zoomIn: () => {
        targetDist = clampDist(targetDist - 0.85);
        updateZoomReadout(targetDist);
      },
      zoomOut: () => {
        targetDist = clampDist(targetDist + 0.85);
        updateZoomReadout(targetDist);
      },
      reset: () => {
        targetDist = DEFAULT_DIST;
        updateZoomReadout(targetDist);
        const { rotX, rotY } = targetAnglesFor(activeHub.lat, activeHub.lng);
        targetX = rotX;
        targetY = rotY;
      },
    };

    focusRef.current = (hub: GlobalHub) => {
      activeId = hub.id;
      const { rotX, rotY } = targetAnglesFor(hub.lat, hub.lng);
      const diff = Math.atan2(Math.sin(rotY - curY), Math.cos(rotY - curY));
      targetY = curY + diff;
      targetX = rotX;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.style.touchAction = "pan-y";

    const onDown = (e: PointerEvent) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        dom.style.cursor = "grabbing";
      } else if (pointers.size === 2) {
        isDragging = false;
        const pts = Array.from(pointers.values());
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchStartCam = targetDist;
      }
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (pointers.has(e.pointerId)) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (pointers.size === 2 && pinchStartDist > 10) {
        const pts = Array.from(pointers.values());
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        targetDist = clampDist(pinchStartCam * (pinchStartDist / Math.max(10, d)));
        updateZoomReadout(targetDist);
        return;
      }
      if (!isDragging) return;
      targetY += (e.clientX - lastX) * 0.008;
      targetX = Math.max(-0.9, Math.min(0.9, targetX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchStartDist = 0;
      if (pointers.size === 0) {
        isDragging = false;
        dom.style.cursor = "grab";
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetDist = clampDist(targetDist + e.deltaY * 0.0032);
      updateZoomReadout(targetDist);
    };

    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);
    dom.addEventListener("wheel", onWheel, { passive: false });

    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width < 10 || height < 10) return;
      camera.fov = width < 420 ? 39 : 34;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    });
    io.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!inView) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      curY += (targetY - curY) * Math.min(1, dt * 4.5);
      curX += (targetX - curX) * Math.min(1, dt * 4.5);
      curDist += (targetDist - curDist) * Math.min(1, dt * 7.0);
      globeGroup.rotation.y = curY;
      globeGroup.rotation.x = curX;
      camera.position.z = curDist;

      if (!prefersReduced) {
        travelers.forEach((tr) => {
          const u = (t * tr.speed + tr.offset) % 1;
          tr.mesh.position.copy(tr.curve.getPoint(u));
        });
        pulseRings.forEach((halo, id) => {
          const isSel = id === activeId;
          const pulse = isSel ? 1.2 + Math.sin(t * 3.4) * 0.42 : 1.0 + Math.sin(t * 1.8) * 0.14;
          halo.scale.setScalar(pulse);
          (halo.material as THREE.MeshBasicMaterial).opacity = isSel ? 0.95 : 0.42;
        });
        pinMeshes.forEach((pin, id) => {
          const isSel = id === activeId;
          (pin.material as THREE.MeshStandardMaterial).emissiveIntensity = isSel ? 2.2 : id === "india" ? 1.5 : 0.75;
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      focusRef.current = null;
      zoomApiRef.current = null;
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      dom.removeEventListener("wheel", onWheel);
      colorTex.dispose();
      bumpTex.dispose();
      roughTex.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      pinGeo.dispose();
      ringGeo.dispose();
      travGeo.dispose();
      travMat.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative h-[330px] w-full min-w-0 overflow-hidden sm:h-[400px] lg:h-[450px]">
      {/* Subtle grounded shadow ellipse beneath the Earth matching the reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto h-7 w-[58%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(12, 30, 62, 0.22) 0%, rgba(12, 30, 62, 0.08) 48%, transparent 74%)",
        }}
      />

      {/* Crisp Zoom Controls */}
      <div className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5">
        <span className="rounded-full border border-[#14100c]/10 bg-white/90 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#3f3933] shadow-xs">
          {zoomFactor.toFixed(1)}×
        </span>
        <button
          type="button"
          onClick={() => zoomApiRef.current?.zoomIn()}
          className="wood-btn-secondary h-8 w-8 min-h-0 rounded-lg p-0"
          aria-label="Zoom in globe"
          title="Zoom in"
        >
          <ZoomIn size={14} />
        </button>
        <button
          type="button"
          onClick={() => zoomApiRef.current?.zoomOut()}
          className="wood-btn-secondary h-8 w-8 min-h-0 rounded-lg p-0"
          aria-label="Zoom out globe"
          title="Zoom out"
        >
          <ZoomOut size={14} />
        </button>
        <button
          type="button"
          onClick={() => zoomApiRef.current?.reset()}
          className="wood-btn-secondary h-8 w-8 min-h-0 rounded-lg p-0"
          aria-label="Reset globe view"
          title="Reset view"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div
        ref={mountRef}
        className="relative z-10 h-full w-full"
        aria-label={`Interactive 3D Earth sourcing globe focused on ${activeHub.country}`}
      >
        {webglFailed && (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-[#4a433c]">
            Global sourcing network spanning India, China, Italy, Spain, Greece, Turkey, Oman, and Malaysia.
          </div>
        )}
      </div>
    </div>
  );
}
