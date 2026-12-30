"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import type { DivisionId } from "@/lib/data";
import { asset } from "@/lib/utils";

interface MaterialTurntable3DProps {
  activeId: DivisionId;
  activeIndex: string;
  caption: string;
  detail: string;
}

interface MaterialBank {
  walnut: THREE.MeshStandardMaterial;
  walnutDark: THREE.MeshStandardMaterial;
  teak: THREE.MeshStandardMaterial;
  oak: THREE.MeshStandardMaterial;
  fluted: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  brassMatte: THREE.MeshStandardMaterial;
  bronzeDark: THREE.MeshStandardMaterial;
  calacatta: THREE.MeshPhysicalMaterial;
  nero: THREE.MeshPhysicalMaterial;
  rosso: THREE.MeshPhysicalMaterial;
  terracotta: THREE.MeshStandardMaterial;
  glowWarm: THREE.MeshStandardMaterial;
  crystal: THREE.MeshPhysicalMaterial;
  glassBronze: THREE.MeshPhysicalMaterial;
  pine: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
}

function makeDialTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  ctx.fillStyle = "#fdfbf6";
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric architectural compass rings on honed Calacatta marble
  for (let r = 80; r < 490; r += 16) {
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 64 === 0 ? "rgba(194,144,44,0.38)" : "rgba(182,140,58,0.08)";
    ctx.lineWidth = r % 64 === 0 ? 2 : 1;
    ctx.stroke();
  }

  // Degree calibration ticks along outer 24K gold track
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const major = i % 9 === 0;
    const r0 = major ? 424 : 446;
    const r1 = 468;
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
    ctx.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
    ctx.strokeStyle = major ? "rgba(196,142,36,0.82)" : "rgba(156,114,34,0.28)";
    ctx.lineWidth = major ? 2.8 : 1.3;
    ctx.stroke();
  }

  // Crosshair axes
  ctx.strokeStyle = "rgba(196,146,44,0.2)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(c - 400, c);
  ctx.lineTo(c + 400, c);
  ctx.moveTo(c, c - 400);
  ctx.lineTo(c, c + 400);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates a fine crystalline mineral-vein micro-bump map so zoomed-in
 * marble slabs exhibit tactile natural polish variation and glossy specular sheen.
 */
function makeMarbleMicroBump(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#848484";
  ctx.fillRect(0, 0, size, size);

  // Subtle layered mineral veining micro-relief
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    let x = (i * 37) % size;
    let y = 0;
    ctx.moveTo(x, y);
    for (let step = 0; step < 16; step++) {
      x += Math.sin(step * 0.7 + i) * 18;
      y += size / 16;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)";
    ctx.lineWidth = 1.2 + (i % 3) * 0.9;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function buildSculpture(id: DivisionId, m: MaterialBank): { group: THREE.Group; update: (t: number) => void } {
  const g = new THREE.Group();
  let update = (_t: number) => {};

  const addBox = (
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    parent: THREE.Object3D = g
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  if (id === "marble") {
    // Polished Calacatta Gold & 24K brushed-gold gallery A-frame display rack with 3 angled polished marble slabs
    addBox(2.2, 0.12, 1.35, m.calacatta, 0, 0.06, 0);
    addBox(2.24, 0.036, 1.39, m.brass, 0, 0.132, 0);

    // Rack 24K gold divider rails
    for (const zOff of [-0.42, -0.02, 0.38]) {
      addBox(2.0, 0.075, 0.065, m.brassMatte, 0, 0.18, zOff);
    }

    const slab1 = addBox(1.5, 2.05, 0.09, m.calacatta, -0.22, 1.2, -0.34);
    slab1.rotation.y = 0.08;
    slab1.rotation.x = -0.08;
    // Fine 24K gold bevel frame around hero Calacatta slab for crisp gallery contrast
    const slab1Frame = addBox(1.54, 2.09, 0.072, m.brassMatte, -0.22, 1.2, -0.352);
    slab1Frame.rotation.y = 0.08;
    slab1Frame.rotation.x = -0.08;

    const slab2 = addBox(1.38, 1.72, 0.08, m.nero, 0.16, 1.03, 0.05);
    slab2.rotation.y = -0.1;
    slab2.rotation.x = -0.06;

    const slab3 = addBox(1.18, 1.28, 0.08, m.rosso, 0.34, 0.81, 0.43);
    slab3.rotation.y = -0.18;
    slab3.rotation.x = -0.04;

    // Raw polished quarry sample cube on the left corner
    const cube = addBox(0.46, 0.46, 0.46, m.calacatta, -0.78, 0.42, 0.42);
    cube.rotation.y = 0.45;
    addBox(0.48, 0.025, 0.48, m.brass, -0.78, 0.19, 0.42);

    // Brass collar clip & fine edge trims on hero slabs for crisp close-up shine
    addBox(0.38, 0.055, 0.14, m.brass, -0.22, 2.23, -0.42);
    addBox(1.52, 0.025, 0.105, m.brassMatte, -0.22, 0.18, -0.34);
    addBox(0.28, 0.045, 0.12, m.brass, 0.16, 1.9, 0.01);

    // Calibrated CNC Cut-to-Size (C2S) tile stack on the right corner
    for (let k = 0; k < 4; k++) {
      const tile = addBox(0.42, 0.042, 0.42, k % 2 === 0 ? m.calacatta : m.rosso, 0.86, 0.175 + k * 0.048, 0.24);
      tile.rotation.y = 0.14 + k * 0.06;
    }

    update = (t) => {
      cube.position.y = 0.44 + Math.sin(t * 1.4) * 0.026;
      cube.rotation.y = 0.45 + t * 0.28;
    };
  } else if (id === "doors") {
    // Monumental double-leaf fluted walnut pivot entrance door inside travertine & timber portal
    // Base threshold
    addBox(2.2, 0.1, 0.85, m.nero, 0, 0.05, 0);
    // Flanking travertine piers
    addBox(0.36, 2.35, 0.48, m.calacatta, -0.92, 1.26, -0.06);
    addBox(0.36, 2.35, 0.48, m.calacatta, 0.92, 1.26, -0.06);
    // Recessed glowing cove strips inside piers
    addBox(0.03, 2.22, 0.04, m.glowWarm, -0.73, 1.24, 0.18);
    addBox(0.03, 2.22, 0.04, m.glowWarm, 0.73, 1.24, 0.18);
    // Top timber lintel + brass reveal
    addBox(2.2, 0.24, 0.54, m.walnutDark, 0, 2.52, -0.04);
    addBox(1.48, 0.04, 0.08, m.brass, 0, 2.39, 0.16);
    // Warm sunlit interior backdrop glow behind the door
    addBox(1.24, 2.22, 0.05, m.glowWarm, 0, 1.22, -0.24);
    // Outer modular door jamb
    addBox(0.09, 2.3, 0.34, m.teak, -0.66, 1.25, 0);
    addBox(0.09, 2.3, 0.34, m.teak, 0.66, 1.25, 0);

    // Left door leaf (pivots around outer left edge)
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-0.58, 0.11, 0.04);
    g.add(leftPivot);
    addBox(0.57, 2.22, 0.1, m.fluted, 0.29, 1.11, 0, leftPivot);
    addBox(0.025, 2.18, 0.115, m.brass, 0.46, 1.11, 0, leftPivot);
    // Half circular brass pull
    const leftPull = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.04, 28, 1, false, Math.PI, Math.PI),
      m.brass
    );
    leftPull.rotation.x = Math.PI / 2;
    leftPull.position.set(0.55, 1.05, 0.09);
    leftPivot.add(leftPull);

    // Right door leaf (pivots around outer right edge)
    const rightPivot = new THREE.Group();
    rightPivot.position.set(0.58, 0.11, 0.04);
    g.add(rightPivot);
    addBox(0.57, 2.22, 0.1, m.fluted, -0.29, 1.11, 0, rightPivot);
    addBox(0.025, 2.18, 0.115, m.brass, -0.46, 1.11, 0, rightPivot);
    const rightPull = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.04, 28, 1, false, 0, Math.PI),
      m.brass
    );
    rightPull.rotation.x = Math.PI / 2;
    rightPull.position.set(-0.55, 1.05, 0.09);
    rightPivot.add(rightPull);

    update = (t) => {
      const swing = (Math.sin(t * 0.85) * 0.5 + 0.5) * 0.42;
      leftPivot.rotation.y = -swing;
      rightPivot.rotation.y = swing;
    };
  } else if (id === "kitchens") {
    // Bespoke architectural kitchen island + tall walnut back wall cabinets
    // Back wall plinth & tall cabinetry
    addBox(2.25, 1.78, 0.52, m.walnutDark, 0, 0.9, -0.64);
    addBox(1.5, 0.72, 0.08, m.calacatta, 0, 1.06, -0.36); // Marble backsplash niche
    addBox(1.48, 0.48, 0.36, m.teak, 0, 1.62, -0.5); // Recessed upper cabinet
    addBox(1.46, 0.028, 0.04, m.glowWarm, 0, 1.37, -0.36); // Under-cabinet LED
    addBox(1.48, 0.62, 0.44, m.fluted, 0, 0.32, -0.48); // Lower counter base
    addBox(1.5, 0.05, 0.48, m.calacatta, 0, 0.66, -0.46); // Back counter top

    // Brass vertical pulls on flanking tall doors
    for (const xOff of [-0.92, 0.92]) {
      addBox(0.022, 0.62, 0.04, m.brass, xOff, 0.95, -0.36);
    }

    // Foreground monolithic fluted walnut island
    addBox(1.66, 0.74, 0.72, m.fluted, 0.06, 0.42, 0.42);
    addBox(1.56, 0.08, 0.62, m.bronzeDark, 0.06, 0.04, 0.42); // Recessed toe kick
    // Glowing toe-kick strip
    addBox(1.58, 0.02, 0.02, m.glowWarm, 0.06, 0.07, 0.74);
    // Calacatta waterfall top & side slab
    addBox(1.74, 0.08, 0.78, m.calacatta, 0.06, 0.82, 0.42);
    addBox(0.08, 0.84, 0.78, m.calacatta, -0.77, 0.42, 0.42);
    // Brass faucet arch
    addBox(0.04, 0.24, 0.04, m.brass, 0.28, 0.98, 0.36);
    addBox(0.14, 0.03, 0.03, m.brass, 0.34, 1.09, 0.36);
    // Floating linear brass pendant above island
    const pendant = new THREE.Group();
    g.add(pendant);
    addBox(1.22, 0.045, 0.045, m.brass, 0.06, 1.98, 0.42, pendant);
    addBox(1.16, 0.02, 0.02, m.glowWarm, 0.06, 1.95, 0.42, pendant);
    const wireGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.55, 8);
    for (const xOff of [-0.36, 0.48]) {
      const w = new THREE.Mesh(wireGeo, m.brassMatte);
      w.position.set(xOff, 2.26, 0.42);
      pendant.add(w);
    }

    update = (t) => {
      pendant.position.y = Math.sin(t * 1.2) * 0.015;
    };
  } else if (id === "wardrobes") {
    // Open-bay illuminated walk-in walnut dressing pavilion + glass-top center island
    addBox(2.2, 2.15, 0.56, m.walnutDark, 0, 1.08, -0.46);
    // 4 vertical dividers
    for (const xOff of [-1.05, -0.35, 0.35, 1.05]) {
      addBox(0.07, 2.08, 0.58, m.teak, xOff, 1.08, -0.44);
    }
    // Vertical warm LED light rails inside bays
    for (const xOff of [-0.99, -0.29, 0.41]) {
      addBox(0.02, 1.96, 0.025, m.glowWarm, xOff, 1.08, -0.22);
    }
    // Shelves + LED strips
    for (const yOff of [0.58, 1.66, 2.12]) {
      addBox(2.14, 0.055, 0.56, m.teak, 0, yOff, -0.44);
    }
    // Brushed brass hanging rods in left & right bays
    const rodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.64, 12);
    rodGeo.rotateZ(Math.PI / 2);
    for (const xOff of [-0.7, 0.7]) {
      const rod = new THREE.Mesh(rodGeo, m.brass);
      rod.position.set(xOff, 1.5, -0.44);
      g.add(rod);
    }
    // Sculptural folded architectural linen blocks in center bay
    for (const yOff of [0.76, 1.02, 1.28, 1.52]) {
      addBox(0.46, 0.035, 0.48, m.teak, 0, yOff, -0.44);
      addBox(0.32, 0.1, 0.28, yOff > 1.2 ? m.plaster : m.oak, 0, yOff + 0.07, -0.44);
    }
    // Bronze-tinted fluted glass sliding shutter over right bay
    const shutter = addBox(0.66, 2.0, 0.035, m.glassBronze, 0.7, 1.08, -0.14);
    addBox(0.025, 2.02, 0.05, m.brass, 0.38, 1.08, -0.14);

    // Foreground walnut accessory center island with glass top
    addBox(1.18, 0.56, 0.58, m.teak, -0.05, 0.32, 0.48);
    addBox(1.1, 0.06, 0.5, m.bronzeDark, -0.05, 0.03, 0.48);
    addBox(1.2, 0.04, 0.6, m.calacatta, -0.05, 0.61, 0.48);
    addBox(0.34, 0.022, 0.03, m.brass, -0.05, 0.42, 0.78);
    addBox(0.34, 0.022, 0.03, m.brass, -0.05, 0.22, 0.78);

    update = (t) => {
      shutter.position.x = 0.7 - (Math.sin(t * 0.7) * 0.5 + 0.5) * 0.36;
    };
  } else if (id === "flooring") {
    // 3D EXPLODED 3-PLY ENGINEERED WOODEN FLOORING PLANK (from PDF p.24!)
    const stack = new THREE.Group();
    stack.position.y = 1.05;
    stack.rotation.y = 0.48;
    stack.rotation.x = 0.14;
    g.add(stack);

    // Bottom transverse backing ply
    const bottomPly = new THREE.Group();
    addBox(2.25, 0.12, 0.96, m.teak, 0, 0, 0, bottomPly);
    stack.add(bottomPly);

    // Middle cross-laid pine/poplar stability core slats + click-lock tongue edge
    const midCore = new THREE.Group();
    for (let i = -5; i <= 5; i++) {
      addBox(0.17, 0.22, 0.96, i % 2 === 0 ? m.pine : m.oak, i * 0.2, 0, 0, midCore);
    }
    // Click-lock brass-highlighted profile tongue
    addBox(2.25, 0.06, 0.1, m.brass, 0, -0.02, 0.52, midCore);
    stack.add(midCore);

    // Top real European White Oak wear veneer plank (lacquered)
    const topPly = new THREE.Group();
    addBox(2.25, 0.11, 0.96, m.oak, 0, 0, 0, topPly);
    addBox(2.26, 0.018, 0.97, m.brass, 0, 0.06, 0, topPly); // Micro-bevel gleam
    stack.add(topPly);

    // Floating hairline vertical brass guide pins
    const pinGeo = new THREE.CylinderGeometry(0.01, 0.01, 1.45, 8);
    for (const [px, pz] of [[-1.02, -0.4], [1.02, -0.4], [-1.02, 0.4], [1.02, 0.4]]) {
      const pin = new THREE.Mesh(pinGeo, m.brassMatte);
      pin.position.set(px, 0.05, pz);
      stack.add(pin);
    }

    update = (t) => {
      const spread = 0.42 + (Math.sin(t * 1.15) * 0.5 + 0.5) * 0.22;
      bottomPly.position.y = -spread;
      midCore.position.y = 0;
      topPly.position.y = spread;
      stack.position.y = 1.12 + Math.sin(t * 0.9) * 0.04;
    };
  } else if (id === "signage") {
    // Architectural backlit wayfinding monolith totem on smoked walnut + stone plinth
    addBox(1.55, 0.16, 1.05, m.calacatta, 0, 0.08, 0);
    addBox(1.12, 0.22, 0.68, m.walnutDark, 0, 0.27, 0);
    // Main bronze monolith chassis
    addBox(0.84, 2.08, 0.26, m.bronzeDark, -0.04, 1.42, 0);
    // Offset carved walnut vertical wing
    addBox(0.28, 2.18, 0.34, m.fluted, 0.44, 1.47, -0.02);
    // Warm halo-lit recessed LED vertical channel between stone & walnut wing
    const halo = addBox(0.04, 2.04, 0.28, m.glowWarm, 0.32, 1.44, 0);
    // Illuminated ivory directory face inset
    addBox(0.64, 1.76, 0.03, m.plaster, -0.05, 1.42, 0.13);
    // Crisp architectural directional brass bars on the face
    for (let i = 0; i < 6; i++) {
      const y = 2.02 - i * 0.24;
      const w = i % 2 === 0 ? 0.44 : 0.34;
      addBox(w, 0.038, 0.02, i === 0 ? m.brass : m.walnutDark, -0.05 - (0.44 - w) / 2, y, 0.155);
      addBox(0.05, 0.05, 0.022, m.brass, 0.2, y, 0.155);
    }
    // Companion floating low garden landmark monolith
    addBox(0.88, 0.36, 0.22, m.nero, -0.62, 0.34, 0.44);
    addBox(0.68, 0.06, 0.04, m.glowWarm, -0.62, 0.38, 0.56);

    update = (t) => {
      const mat = halo.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.35 + Math.sin(t * 2.0) * 0.28;
    };
  } else if (id === "strategic-sourced") {
    // Strategic Sourced Products: Cascading chandelier, 24K geometric sculpture, brass lever & botanical planter
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.08, 36), m.bronzeDark);
    canopy.position.set(0, 2.38, 0);
    g.add(canopy);
    const canopyRim = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.022, 12, 48), m.brass);
    canopyRim.rotation.x = Math.PI / 2;
    canopyRim.position.set(0, 2.34, 0);
    g.add(canopyRim);

    const chandelier = new THREE.Group();
    chandelier.position.y = 2.32;
    g.add(chandelier);

    const tiers = [
      { r: 0.56, count: 16, len: 0.5, drop: 0.36 },
      { r: 0.38, count: 12, len: 0.58, drop: 0.64 },
      { r: 0.2, count: 8, len: 0.52, drop: 0.9 },
    ];
    for (const tier of tiers) {
      for (let i = 0; i < tier.count; i++) {
        const a = (i / tier.count) * Math.PI * 2;
        const x = Math.cos(a) * tier.r;
        const z = Math.sin(a) * tier.r;
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.018, tier.len, 10),
          i % 3 === 0 ? m.glowWarm : m.crystal
        );
        rod.position.set(x, -tier.drop, z);
        chandelier.add(rod);

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.07, 10), m.brass);
        cap.position.set(x, -tier.drop + tier.len / 2, z);
        chandelier.add(cap);
      }
    }

    // Stepped Calacatta Gold gallery base with 24K trim
    addBox(1.88, 0.16, 0.98, m.calacatta, 0, 0.08, 0);
    addBox(1.92, 0.028, 1.02, m.brass, 0, 0.17, 0);

    // Left: Faceted 24K golden geometric sculpture (Amuse Sculptures collection)
    addBox(0.52, 0.26, 0.52, m.nero, -0.56, 0.3, 0);
    const sculpture = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), m.brass);
    sculpture.position.set(-0.56, 0.72, 0);
    sculpture.castShadow = true;
    g.add(sculpture);
    const scRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 12, 36), m.brassMatte);
    scRing.position.set(-0.56, 0.72, 0);
    g.add(scRing);

    // Center: Precision machined smart architectural door lever plinth
    addBox(0.68, 0.36, 0.42, m.walnutDark, 0.1, 0.35, 0.06);
    const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.045, 24), m.brass);
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(-0.04, 0.36, 0.28);
    g.add(rosette);
    addBox(0.38, 0.048, 0.048, m.brass, 0.14, 0.36, 0.34);

    // Right: Architectural botanical planter (Artificial Plants & Vertical Greenery)
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.32, 24), m.calacatta);
    pot.position.set(0.68, 0.33, -0.02);
    g.add(pot);
    const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.015, 10, 28), m.brass);
    potRim.rotation.x = Math.PI / 2;
    potRim.position.set(0.68, 0.49, -0.02);
    g.add(potRim);
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x3b6e4c, roughness: 0.58, metalness: 0.04 });
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13 - k * 0.008, 0), foliageMat);
      leaf.position.set(0.68 + Math.cos(a) * 0.08, 0.62 + (k % 2) * 0.12, -0.02 + Math.sin(a) * 0.08);
      g.add(leaf);
    }

    update = (t) => {
      chandelier.rotation.y = t * 0.22;
      chandelier.position.y = 2.32 + Math.sin(t * 1.1) * 0.025;
      sculpture.rotation.y = t * 0.55;
      sculpture.rotation.x = Math.sin(t * 0.8) * 0.18;
      scRing.rotation.y = -t * 0.42;
      scRing.rotation.x = Math.PI * 0.28;
    };
  } else if (id === "furniture") {
    // Outdoors & Indoor Furnitures: Sculptural bouclé indoor lounge, marble table, brass lamp & modern poolside lounger
    // Dual-zone architectural travertine & warm oak terrace deck
    addBox(2.26, 0.12, 1.62, m.calacatta, 0, 0.06, 0);
    addBox(2.3, 0.026, 1.66, m.brass, 0, 0.13, 0);
    // Subtle infinity-pool water strip along front-right outdoor zone
    const poolMat = new THREE.MeshPhysicalMaterial({
      color: 0x2c8ba6,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.86,
    });
    addBox(0.95, 0.04, 0.46, poolMat, 0.56, 0.145, 0.52);

    // Indoor Luxury Curved Sofa (ivory bouclé cushions + wooden plinth base)
    const fabricMat = new THREE.MeshStandardMaterial({ color: 0xf4eee2, roughness: 0.85, metalness: 0.02 });
    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(-0.36, 0.14, -0.34);
    g.add(sofaGroup);
    addBox(1.36, 0.1, 0.64, m.oak, 0, 0.07, 0, sofaGroup); // Recessed wood frame
    addBox(1.32, 0.22, 0.58, fabricMat, 0, 0.22, 0.02, sofaGroup); // Plush seat cushion
    addBox(1.34, 0.42, 0.16, fabricMat, 0, 0.44, -0.22, sofaGroup); // Sculpted backrest
    addBox(0.16, 0.34, 0.58, fabricMat, -0.6, 0.38, 0.02, sofaGroup); // Left arm
    addBox(0.16, 0.34, 0.58, fabricMat, 0.6, 0.38, 0.02, sofaGroup); // Right arm
    // Accent bronze pillow blocks
    const pillow1 = addBox(0.24, 0.2, 0.08, m.brassMatte, -0.38, 0.42, -0.08, sofaGroup);
    pillow1.rotation.z = 0.16;
    const pillow2 = addBox(0.24, 0.2, 0.08, m.terracotta, 0.36, 0.42, -0.08, sofaGroup);
    pillow2.rotation.z = -0.14;

    // Monolithic Honed Calacatta Marble Coffee Table
    addBox(0.86, 0.08, 0.48, m.calacatta, -0.36, 0.42, 0.34);
    addBox(0.14, 0.28, 0.38, m.calacatta, -0.62, 0.26, 0.34);
    addBox(0.14, 0.28, 0.38, m.calacatta, -0.1, 0.26, 0.34);
    // Decorative brass centerpiece bowl on coffee table
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.06, 0.07, 20), m.brass);
    bowl.position.set(-0.36, 0.5, 0.34);
    g.add(bowl);

    // Sleek 24K Brass Arched Floor Lamp beside indoor sofa
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 24), m.nero);
    lampBase.position.set(-0.98, 0.16, -0.42);
    g.add(lampBase);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.56, 12), m.brass);
    pole.position.set(-0.98, 0.94, -0.42);
    g.add(pole);
    addBox(0.42, 0.026, 0.026, m.brass, -0.78, 1.71, -0.36);
    const shade = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 16), m.glowWarm);
    shade.position.set(-0.6, 1.62, -0.32);
    g.add(shade);

    // Outdoor Modern Poolside Sun Lounger (right terrace)
    const lounger = new THREE.Group();
    lounger.position.set(0.66, 0.14, -0.16);
    lounger.rotation.y = -0.22;
    g.add(lounger);
    addBox(0.56, 0.06, 1.16, m.oak, 0, 0.14, 0, lounger);
    // Legs
    for (const [lx, lz] of [[-0.24, -0.48], [0.24, -0.48], [-0.24, 0.48], [0.24, 0.48]]) {
      addBox(0.05, 0.14, 0.05, m.bronzeDark, lx, 0.07, lz, lounger);
    }
    // Flat cushion & inclined backrest
    addBox(0.5, 0.07, 0.72, fabricMat, 0, 0.2, 0.18, lounger);
    const backRest = new THREE.Group();
    backRest.position.set(0, 0.2, -0.2);
    backRest.rotation.x = 0.56;
    lounger.add(backRest);
    addBox(0.54, 0.05, 0.44, m.oak, 0, 0, -0.2, backRest);
    addBox(0.48, 0.065, 0.4, fabricMat, 0, 0.05, -0.2, backRest);

    // Architectural resort shade canopy pergola above outdoor lounger
    const canopyPost = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.62, 12), m.bronzeDark);
    canopyPost.position.set(0.95, 0.94, -0.58);
    g.add(canopyPost);
    const umbrella = new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.18, 8), fabricMat);
    umbrella.position.set(0.68, 1.72, -0.32);
    g.add(umbrella);
    const umbrellaCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), m.brass);
    umbrellaCap.position.set(0.68, 1.82, -0.32);
    g.add(umbrellaCap);

    update = (t) => {
      const mat = shade.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.3 + Math.sin(t * 1.8) * 0.25;
      umbrella.rotation.y = Math.sin(t * 0.6) * 0.06;
    };
  } else {
    // Division 09: Advertisement Services (Curved Architectural DOOH LED Billboard, Cantilever Unipole & Backlit Totem)
    // Sleek polished stone metropolitan plaza plinth
    addBox(2.26, 0.14, 1.56, m.nero, 0, 0.07, 0);
    addBox(2.3, 0.026, 1.6, m.brass, 0, 0.15, 0);

    // Architectural glass & bronze building podium supporting a monumental curved DOOH LED Billboard
    addBox(1.54, 1.86, 0.86, m.bronzeDark, -0.24, 1.08, -0.26);
    // Warm architectural retail storefront windows along base
    for (let i = 0; i < 4; i++) {
      addBox(0.28, 0.42, 0.04, m.glowWarm, -0.74 + i * 0.34, 0.42, 0.18);
    }

    // Procedural animated-look high-brightness DOOH LED billboard texture (24K gold ribbons on deep midnight navy)
    const ledCanvas = document.createElement("canvas");
    ledCanvas.width = 512;
    ledCanvas.height = 256;
    const lctx = ledCanvas.getContext("2d")!;
    const bg = lctx.createLinearGradient(0, 0, 512, 256);
    bg.addColorStop(0, "#0b1138");
    bg.addColorStop(0.5, "#19245e");
    bg.addColorStop(1, "#080c29");
    lctx.fillStyle = bg;
    lctx.fillRect(0, 0, 512, 256);
    // Flowing golden architectural wave ribbons
    for (let k = 0; k < 5; k++) {
      lctx.beginPath();
      lctx.moveTo(0, 60 + k * 34);
      lctx.bezierCurveTo(160, 12 + k * 28, 320, 210 - k * 24, 512, 80 + k * 26);
      lctx.strokeStyle = k % 2 === 0 ? "#f7d478" : "#d99e32";
      lctx.lineWidth = 10 - k * 1.3;
      lctx.stroke();
    }
    // Clean geometric gold framing badge
    lctx.strokeStyle = "rgba(255, 232, 166, 0.78)";
    lctx.lineWidth = 4;
    lctx.strokeRect(20, 20, 472, 216);

    const ledTex = new THREE.CanvasTexture(ledCanvas);
    ledTex.colorSpace = THREE.SRGBColorSpace;
    const ledMat = new THREE.MeshStandardMaterial({
      map: ledTex,
      emissiveMap: ledTex,
      emissive: new THREE.Color(0xfff0cc),
      emissiveIntensity: 1.15,
      roughness: 0.16,
      metalness: 0.15,
    });

    // Monumental curved L-wrap DOOH LED Screen mounted on tower facade
    addBox(1.58, 0.92, 0.08, m.brass, -0.24, 1.38, 0.21); // Golden metallic bezel
    const mainScreen = addBox(1.48, 0.82, 0.05, ledMat, -0.24, 1.38, 0.25);
    // Wrap-around right return LED panel for signature 3D anamorphic corner billboard feel
    addBox(0.08, 0.92, 0.62, m.brass, 0.56, 1.38, -0.06);
    addBox(0.05, 0.82, 0.54, ledMat, 0.6, 1.38, -0.06);

    // Rooftop brass structural signage frame & accent beacon
    addBox(1.24, 0.16, 0.08, m.brass, -0.24, 2.12, 0.12);
    addBox(1.16, 0.08, 0.05, m.glowWarm, -0.24, 2.12, 0.16);

    // Right foreground: Sleek Cantilever Highway OOH Unipole Billboard
    const unipoleGroup = new THREE.Group();
    unipoleGroup.position.set(0.84, 0.15, 0.34);
    g.add(unipoleGroup);
    const poleCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 1.48, 18), m.bronzeDark);
    poleCol.position.set(0, 0.74, 0);
    unipoleGroup.add(poleCol);
    addBox(0.88, 0.52, 0.09, m.brass, -0.1, 1.56, 0, unipoleGroup);
    const uniFace = addBox(0.8, 0.44, 0.04, ledMat, -0.1, 1.56, 0.045, unipoleGroup);
    // Twin overhead billboard spotlights
    for (const sx of [-0.32, 0.12]) {
      addBox(0.04, 0.04, 0.16, m.brassMatte, sx, 1.84, 0.1, unipoleGroup);
      addBox(0.06, 0.025, 0.05, m.glowWarm, sx, 1.82, 0.18, unipoleGroup);
    }

    // Left foreground: Illuminated Retail & Mall Backlit Glow-Box Totem
    addBox(0.38, 0.88, 0.14, m.bronzeDark, -0.82, 0.58, 0.54);
    addBox(0.32, 0.74, 0.04, m.glowWarm, -0.82, 0.6, 0.61);
    addBox(0.4, 0.04, 0.16, m.brass, -0.82, 1.03, 0.54);

    update = (t) => {
      ledMat.emissiveIntensity = 1.05 + Math.sin(t * 2.1) * 0.22;
      unipoleGroup.rotation.y = -0.25 + Math.sin(t * 0.75) * 0.14;
      void mainScreen;
      void uniFace;
    };
  }

  return { group: g, update };
}

export function MaterialTurntable3D({
  activeId,
  activeIndex,
  caption,
  detail,
}: MaterialTurntable3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeIdRef = useRef<DivisionId>(activeId);
  const [webglFailed, setWebglFailed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Swap & zoom hooks kept inside refs so React updates never rebuild the WebGLRenderer
  const swapRef = useRef<((id: DivisionId) => void) | null>(null);
  const zoomApiRef = useRef<{ zoomIn: () => void; zoomOut: () => void; reset: () => void } | null>(null);

  useEffect(() => {
    activeIdRef.current = activeId;
    swapRef.current?.(activeId);
  }, [activeId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const initW = Math.max(240, container.clientWidth || 360);
    const initH = Math.max(300, container.clientHeight || 400);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Offline sunlit studio environment reflections for marble & brushed brass
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 1.08;

    const camera = new THREE.PerspectiveCamera(
      initW < 420 ? 41 : 34,
      initW / initH,
      0.1,
      40
    );
    const DEFAULT_DIST = 7.2;
    const MIN_DIST = 2.55;
    const MAX_DIST = 8.4;
    let targetDist = DEFAULT_DIST;
    let curDist = DEFAULT_DIST;
    camera.position.set(0, 2.9, DEFAULT_DIST);
    camera.lookAt(0, 0.98, 0);

    // Bright museum-grade architectural gallery daylight lighting + moving specular reflection sweep
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8cfc2, 1.12);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffcf4, 2.25);
    key.position.set(4.6, 7.8, 5.4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    const d = 3.2;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xf6e6c8, 1.05);
    rim.position.set(-5.2, 4.0, -4.4);
    scene.add(rim);

    // Subtle moving + cursor-reactive 24K studio highlight light so polished marble veins & gold catch lifelike sheen
    const specSweep = new THREE.PointLight(0xfff3d4, 4.4, 15, 1.5);
    specSweep.position.set(2.4, 3.2, 3.6);
    scene.add(specSweep);

    const goldRimLight = new THREE.PointLight(0xffd778, 2.8, 13, 1.6);
    goldRimLight.position.set(-3.0, 2.2, 2.8);
    scene.add(goldRimLight);

    // Load local WebP PBR textures at max GPU anisotropy (basePath-aware for GitHub Pages)
    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
    const loader = new THREE.TextureLoader();
    const loadTex = (url: string, isColor = true, repeat = 1) => {
      const tex = loader.load(asset(url));
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat, repeat);
      tex.anisotropy = maxAniso;
      return tex;
    };

    const bump = loadTex("/textures/wood-bump.webp", false, 1.5);
    const marbleBump = makeMarbleMicroBump();
    const walnutTex = loadTex("/textures/walnut-dark.webp", true, 1.2);
    const teakTex = loadTex("/textures/teak-veneer.webp", true, 1.2);
    const oakTex = loadTex("/textures/honey-oak.webp", true, 1.2);
    const flutedTex = loadTex("/textures/fluted-walnut.webp", true, 1.4);
    const calTex = loadTex("/textures/calacatta-gold-bg.webp", true, 1);
    const neroTex = loadTex("/textures/marble-nero.webp", true, 1);
    const rossoTex = loadTex("/textures/marble-rosso.webp", true, 1);
    const dialTex = makeDialTexture();

    const bank: MaterialBank = {
      walnut: new THREE.MeshStandardMaterial({ map: walnutTex, bumpMap: bump, bumpScale: 0.028, roughness: 0.46, metalness: 0.05 }),
      walnutDark: new THREE.MeshStandardMaterial({ map: walnutTex, color: 0x8f6b52, bumpMap: bump, bumpScale: 0.024, roughness: 0.44, metalness: 0.07 }),
      teak: new THREE.MeshStandardMaterial({ map: teakTex, bumpMap: bump, bumpScale: 0.024, roughness: 0.42, metalness: 0.06 }),
      oak: new THREE.MeshStandardMaterial({ map: oakTex, bumpMap: bump, bumpScale: 0.022, roughness: 0.42, metalness: 0.04 }),
      fluted: new THREE.MeshStandardMaterial({ map: flutedTex, bumpMap: flutedTex, bumpScale: 0.052, roughness: 0.45, metalness: 0.07 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xf2ca68, roughness: 0.13, metalness: 0.98, envMapIntensity: 1.75 }),
      brassMatte: new THREE.MeshStandardMaterial({ color: 0xc99a3b, roughness: 0.28, metalness: 0.92, envMapIntensity: 1.45 }),
      bronzeDark: new THREE.MeshStandardMaterial({ color: 0x261a12, roughness: 0.34, metalness: 0.76 }),
      calacatta: new THREE.MeshPhysicalMaterial({
        map: calTex,
        bumpMap: marbleBump,
        bumpScale: 0.0055,
        roughness: 0.08,
        metalness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        reflectivity: 1.0,
        envMapIntensity: 1.7,
      }),
      nero: new THREE.MeshPhysicalMaterial({
        map: neroTex,
        bumpMap: marbleBump,
        bumpScale: 0.005,
        roughness: 0.09,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        reflectivity: 1.0,
        envMapIntensity: 1.6,
      }),
      rosso: new THREE.MeshPhysicalMaterial({
        map: rossoTex,
        bumpMap: marbleBump,
        bumpScale: 0.005,
        roughness: 0.11,
        metalness: 0.02,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 1.0,
        envMapIntensity: 1.55,
      }),
      terracotta: new THREE.MeshStandardMaterial({ color: 0xb15b38, bumpMap: bump, bumpScale: 0.015, roughness: 0.7, metalness: 0.02 }),
      glowWarm: new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffb85c, emissiveIntensity: 1.45, roughness: 0.3 }),
      crystal: new THREE.MeshPhysicalMaterial({ color: 0xfff8eb, roughness: 0.04, metalness: 0.08, clearcoat: 1.0, transmission: 0.55, transparent: true, opacity: 0.92, envMapIntensity: 1.7 }),
      glassBronze: new THREE.MeshPhysicalMaterial({ color: 0x3b2a1c, roughness: 0.08, metalness: 0.2, clearcoat: 0.9, transparent: true, opacity: 0.62 }),
      pine: new THREE.MeshStandardMaterial({ color: 0xd8b482, bumpMap: bump, bumpScale: 0.018, roughness: 0.6 }),
      plaster: new THREE.MeshStandardMaterial({ color: 0xf1e5cf, roughness: 0.64, metalness: 0.02 }),
    };

    // Turntable master rig
    const turntable = new THREE.Group();
    scene.add(turntable);

    // Calibrated polished White & Gold Calacatta marble gallery plinth with 24K gold bezel rings
    const plinthStoneMat = new THREE.MeshPhysicalMaterial({
      map: calTex,
      roughness: 0.14,
      metalness: 0.03,
      clearcoat: 0.92,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.4,
    });
    const plinthBody = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.2, 0.24, 64), plinthStoneMat);
    plinthBody.position.y = -0.13;
    plinthBody.castShadow = true;
    plinthBody.receiveShadow = true;
    turntable.add(plinthBody);

    const plinthTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.98, 1.98, 0.03, 64),
      new THREE.MeshPhysicalMaterial({ map: dialTex, roughness: 0.22, metalness: 0.08, clearcoat: 0.75, clearcoatRoughness: 0.12 })
    );
    plinthTop.position.y = -0.005;
    plinthTop.receiveShadow = true;
    turntable.add(plinthTop);

    const outerBrassRing = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.024, 16, 72), bank.brass);
    outerBrassRing.rotation.x = Math.PI / 2;
    outerBrassRing.position.y = 0.005;
    turntable.add(outerBrassRing);

    const lowerBrassRing = new THREE.Mesh(new THREE.TorusGeometry(2.19, 0.018, 14, 72), bank.brass);
    lowerBrassRing.rotation.x = Math.PI / 2;
    lowerBrassRing.position.y = -0.25;
    turntable.add(lowerBrassRing);

    // Subtle soft contact shadow disc beneath the plinth on the sunlit studio floor
    const shadowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 48),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.27;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Whisper-subtle architectural dust motes (kept minimal & refined for museum light)
    const moteCount = 24;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.1 + Math.random() * 1.8;
      motePos[i * 3] = Math.cos(a) * r;
      motePos[i * 3 + 1] = 0.3 + Math.random() * 2.6;
      motePos[i * 3 + 2] = Math.sin(a) * r;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xdca738,
      size: 0.032,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Sculpture container
    const holder = new THREE.Group();
    turntable.add(holder);

    const cache = new Map<DivisionId, { group: THREE.Group; update: (t: number) => void }>();
    let currentUpdate = (_t: number) => {};
    let currentGroup: THREE.Group | null = null;
    let enterProgress = 1;

    // Hero 3/4 yaw angle per division so every swap presents the front architecture
    const HERO_YAW: Record<DivisionId, number> = {
      marble: -0.32,
      doors: -0.18,
      kitchens: -0.36,
      wardrobes: -0.22,
      flooring: -0.42,
      signage: -0.34,
      "strategic-sourced": -0.22,
      furniture: -0.34,
      advertisement: -0.32,
    };

    // Rotation state with smooth drag inertia + gentle front-facing sway when idle
    let isDragging = false;
    let userDragged = false;
    let lastX = 0;
    let lastY = 0;
    let baseYaw = HERO_YAW[activeIdRef.current];
    let targetRotY = baseYaw;
    let currentRotY = baseYaw;
    let targetTiltX = 0.04;
    let currentTiltX = 0.04;
    let swayPhase = 0;

    const mountSculpture = (id: DivisionId) => {
      if (currentGroup) holder.remove(currentGroup);
      let entry = cache.get(id);
      if (!entry) {
        entry = buildSculpture(id, bank);
        cache.set(id, entry);
      }
      currentGroup = entry.group;
      currentUpdate = entry.update;
      holder.add(currentGroup);
      enterProgress = 0;
      userDragged = false;
      swayPhase = 0;
      baseYaw = HERO_YAW[id];
      // Start slightly offset so swapping performs a crisp, refined presentation turn to front 3/4
      currentRotY = baseYaw - 0.55;
      targetRotY = baseYaw;
      targetTiltX = 0.04;
      targetDist = DEFAULT_DIST;
      setZoomLevel(1);
    };

    swapRef.current = mountSculpture;
    mountSculpture(activeIdRef.current);

    // Pointer drag + pinch-to-zoom + wheel-to-zoom + double-click texture macro toggle
    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.style.touchAction = "pan-y";

    const clampDist = (val: number) => Math.max(MIN_DIST, Math.min(MAX_DIST, val));
    const syncZoom = (val: number) => {
      setZoomLevel(Number((DEFAULT_DIST / val).toFixed(1)));
    };

    zoomApiRef.current = {
      zoomIn: () => {
        targetDist = clampDist(targetDist - 1.15);
        syncZoom(targetDist);
      },
      zoomOut: () => {
        targetDist = clampDist(targetDist + 1.15);
        syncZoom(targetDist);
      },
      reset: () => {
        targetDist = DEFAULT_DIST;
        targetRotY = baseYaw;
        targetTiltX = 0.04;
        userDragged = false;
        syncZoom(targetDist);
      },
    };

    const pointers = new Map<number, { x: number; y: number }>();
    let pinchStart = 0;
    let pinchCamStart = DEFAULT_DIST;
    let pointerHover = false;
    let lightTargetX = 2.4;
    let lightTargetY = 3.2;

    const onDown = (e: PointerEvent) => {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        isDragging = true;
        userDragged = true;
        lastX = e.clientX;
        lastY = e.clientY;
        dom.style.cursor = "grabbing";
      } else if (pointers.size === 2) {
        isDragging = false;
        const pts = Array.from(pointers.values());
        pinchStart = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchCamStart = targetDist;
      }
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      // Live 3D studio light tracks pointer across the WebGL viewport for realistic marble & gold shine
      const rect = dom.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerHover = true;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        lightTargetX = nx * 4.2;
        lightTargetY = 2.6 - ny * 2.1;
      }
      if (pointers.has(e.pointerId)) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (pointers.size === 2 && pinchStart > 10) {
        const pts = Array.from(pointers.values());
        const distNow = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        targetDist = clampDist(pinchCamStart * (pinchStart / Math.max(10, distNow)));
        syncZoom(targetDist);
        return;
      }
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.011;
      targetTiltX = Math.max(-0.26, Math.min(0.32, targetTiltX + dy * 0.0048));
    };
    const onLeave = () => {
      pointerHover = false;
    };
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchStart = 0;
      if (pointers.size === 0) {
        isDragging = false;
        dom.style.cursor = "grab";
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetDist = clampDist(targetDist + e.deltaY * 0.0042);
      syncZoom(targetDist);
    };
    const onDblClick = () => {
      targetDist = targetDist < 4.5 ? DEFAULT_DIST : 3.2;
      syncZoom(targetDist);
    };

    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerleave", onLeave);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    dom.addEventListener("dblclick", onDblClick);

    // ResizeObserver (decoupled from canvas inline sizing so mobile shrinks cleanly)
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width < 10 || height < 10) return;
      camera.fov = width < 420 ? 41 : 34;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    ro.observe(container);

    // Pause GPU loop when offscreen
    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!inView) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!isDragging && !prefersReduced) {
        if (userDragged) {
          targetRotY += dt * 0.14;
        } else {
          swayPhase += dt * 0.42;
          targetRotY = baseYaw + Math.sin(swayPhase) * 0.36;
        }
      }

      currentRotY += (targetRotY - currentRotY) * Math.min(1, dt * 6.5);
      currentTiltX += (targetTiltX - currentTiltX) * Math.min(1, dt * 6.5);
      curDist += (targetDist - curDist) * Math.min(1, dt * 7.5);

      const zoomRatio = (DEFAULT_DIST - curDist) / (DEFAULT_DIST - MIN_DIST);
      camera.position.z = curDist;
      camera.position.y = 2.9 - zoomRatio * 1.38;
      camera.lookAt(0, 0.98 + zoomRatio * 0.16, 0);

      turntable.rotation.y = currentRotY;
      turntable.rotation.x = currentTiltX;

      if (enterProgress < 1 && currentGroup) {
        enterProgress = Math.min(1, enterProgress + dt * 3.2);
        const eased = 1 - Math.pow(1 - enterProgress, 3);
        const s = 0.88 + 0.12 * eased;
        currentGroup.scale.setScalar(s);
        currentGroup.position.y = (1 - eased) * 0.18;
      }

      if (!prefersReduced) {
        currentUpdate(t);
        motes.rotation.y = t * 0.04;
        // Cursor-tracked 3D studio light with graceful idle orbit across marble faces
        const desiredX = pointerHover ? lightTargetX : Math.sin(t * 0.58) * 3.4;
        const desiredY = pointerHover ? lightTargetY : 2.9 + Math.cos(t * 0.42) * 0.5;
        const desiredZ = pointerHover ? 3.8 : 2.8 + Math.cos(t * 0.58) * 1.4;
        specSweep.position.x += (desiredX - specSweep.position.x) * Math.min(1, dt * 6.5);
        specSweep.position.y += (desiredY - specSweep.position.y) * Math.min(1, dt * 6.5);
        specSweep.position.z += (desiredZ - specSweep.position.z) * Math.min(1, dt * 6.5);
        goldRimLight.position.x = -specSweep.position.x * 0.7;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      swapRef.current = null;
      zoomApiRef.current = null;
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerleave", onLeave);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      dom.removeEventListener("wheel", onWheel);
      dom.removeEventListener("dblclick", onDblClick);
      envTex.dispose();
      pmrem.dispose();
      [bump, marbleBump, walnutTex, teakTex, oakTex, flutedTex, calTex, neroTex, rossoTex, dialTex].forEach((tx) => tx.dispose());
      Object.values(bank).forEach((mat) => mat.dispose());
      plinthStoneMat.dispose();
      shadowFloor.geometry.dispose();
      (shadowFloor.material as THREE.Material).dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="gallery-card-elevated relative flex h-[450px] w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-[#f3f0ea] sm:h-[530px] sm:rounded-3xl lg:h-[620px]">
      {/* Soft sunlit pearl-and-champagne marble studio cyclorama backdrop behind 3D sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 72% at 50% 42%, #fdfaf3 0%, #f5ecdc 54%, #e5d4b4 100%)",
        }}
      />

      {/* Top gallery calibration & zoom control bar */}
      <div className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs sm:px-6 sm:pt-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#14100c]/12 bg-white/92 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#14100c]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7e5b24]" />
          Division {activeIndex} / 09
        </span>
        <div className="flex items-center gap-1.5">
          <span className="hidden rounded-full border border-[#14100c]/10 bg-white/88 px-3 py-1.5 text-[11px] font-medium tracking-[0.03em] text-[#574f47] sm:inline">
            Drag to rotate · Scroll to zoom
          </span>
          <span className="rounded-full border border-[#14100c]/12 bg-white/92 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#14100c]">
            {zoomLevel.toFixed(1)}×
          </span>
          <button
            type="button"
            onClick={() => zoomApiRef.current?.zoomIn()}
            className="wood-btn-secondary h-8 w-8 min-h-0 rounded-lg p-0"
            aria-label="Zoom in to inspect marble and finish texture"
            title="Zoom in"
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={() => zoomApiRef.current?.zoomOut()}
            className="wood-btn-secondary h-8 w-8 min-h-0 rounded-lg p-0"
            aria-label="Zoom out 3D model"
            title="Zoom out"
          >
            <ZoomOut size={14} />
          </button>
          <button
            type="button"
            onClick={() => zoomApiRef.current?.reset()}
            className="wood-btn-secondary h-8 w-8 min-h-0 rounded-lg p-0"
            aria-label="Reset 3D camera"
            title="Reset view"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Subtle architectural watermark numeral */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-14 select-none font-display text-[7rem] font-light leading-none text-[#14100c]/[0.05] sm:text-[10.5rem]"
      >
        {activeIndex}
      </div>

      {/* WebGL Canvas mount (position-absolute child avoids grid min-width expansion on mobile) */}
      <div
        ref={mountRef}
        className="relative z-10 min-h-0 w-full min-w-0 flex-1 overflow-hidden"
        aria-label={`Interactive 3D architectural model: ${caption}`}
      >
        {webglFailed && (
          <div className="flex h-full items-center justify-center p-8 text-center text-sm text-[#4a433c]">
            Interactive 3D preview requires WebGL. Explore the architectural specifications and gallery beside this panel.
          </div>
        )}
      </div>

      {/* Bottom crisp solid-white caption strip */}
      <div className="relative z-20 shrink-0 border-t border-[#14100c]/10 bg-white px-5 py-4 sm:px-6 sm:py-5">
        <p className="font-display text-xl font-semibold text-[#14100c] sm:text-2xl">{caption}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#574f47] sm:text-[13px]">{detail}</p>
      </div>
    </div>
  );
}
