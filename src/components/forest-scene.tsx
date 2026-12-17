"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type SceneVariant = "landing" | "quiet";

interface ForestSceneProps {
  variant?: SceneVariant;
}

const TAU = Math.PI * 2;
const VOXEL_SCALE = 0.5;
const TILE_MIN = -8 * VOXEL_SCALE;

function createGlowTexture(size = 128): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.2, "rgba(255,255,255,0.8)");
    g.addColorStop(0.52, "rgba(255,255,255,0.22)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeRng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(x: number, y: number, z: number): number {
  const h = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return h - Math.floor(h);
}

/**
 * Accumulates axis-aligned voxel boxes into one vertex-coloured buffer.
 * One draw call, crisp voxel faces, per-block colour jitter for a hand-placed feel.
 */
class VoxelBuilder {
  positions: number[] = [];
  normals: number[] = [];
  colors: number[] = [];
  indices: number[] = [];

  box(
    cx: number,
    cy: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    hex: string,
    jitter = 0.05,
  ) {
    const base = new THREE.Color(hex);
    if (jitter > 0) {
      const f = hash3(cx + sx * 0.31, cy + sy * 0.17, cz + sz * 0.23) - 0.5;
      base.multiplyScalar(1 + f * jitter);
    }
    const hx = sx / 2;
    const hy = sy / 2;
    const hz = sz / 2;
    const x0 = cx - hx;
    const x1 = cx + hx;
    const y0 = cy - hy;
    const y1 = cy + hy;
    const z0 = cz - hz;
    const z1 = cz + hz;

    const face = (
      nx: number,
      ny: number,
      nz: number,
      pts: Array<[number, number, number]>,
    ) => {
      const start = this.positions.length / 3;
      for (const [px, py, pz] of pts) {
        this.positions.push(px, py, pz);
        this.normals.push(nx, ny, nz);
        this.colors.push(base.r, base.g, base.b);
      }
      this.indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
    };

    face(1, 0, 0, [
      [x1, y0, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x1, y0, z1],
    ]);
    face(-1, 0, 0, [
      [x0, y0, z1],
      [x0, y1, z1],
      [x0, y1, z0],
      [x0, y0, z0],
    ]);
    face(0, 1, 0, [
      [x0, y1, z1],
      [x1, y1, z1],
      [x1, y1, z0],
      [x0, y1, z0],
    ]);
    face(0, -1, 0, [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1],
    ]);
    face(0, 0, 1, [
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ]);
    face(0, 0, -1, [
      [x1, y0, z0],
      [x0, y0, z0],
      [x0, y1, z0],
      [x1, y1, z0],
    ]);
  }

  cell(ix: number, iy: number, iz: number, hex: string, jitter = 0.06) {
    this.box(ix + 0.5, iy + 0.5, iz + 0.5, 1, 1, 1, hex, jitter);
  }

  build(material: THREE.Material, shadows = true): THREE.Mesh {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.positions, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.normals, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(this.colors, 3));
    geo.setIndex(this.indices);
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = shadows;
    mesh.receiveShadow = shadows;
    return mesh;
  }
}

const GRASS = ["#26495f", "#204057", "#2f566d", "#1b364c", "#386478", "#173044"];
const DIRT = ["#2f2c46", "#28253d", "#383450", "#211f34"];
const ROCK = ["#242a52", "#1c2145", "#2c3464", "#161b3a"];
const TRUNK = ["#2e2848", "#3b335a", "#231e38", "#4a416c"];
const MAPLE_AMBER = ["#8b6a1e", "#a98226", "#c89d2f", "#e0b63c", "#f3ca50", "#ffdc70", "#ffec9f"];
const MAPLE_INDIGO = ["#2e2963", "#3a347c", "#4a449b", "#5c55b8", "#7770d4", "#a09ae8"];
const PINE_NAVY = ["#0d1d48", "#13295f", "#1b3776", "#24478f", "#315ba8", "#4a78c8", "#84a8eb"];
const FLOWERS = ["#ffe08a", "#f5c453", "#f7ee9e", "#f7ecd0", "#8c9be2", "#b9c2f2", "#f2c14e"];

export default function ForestScene({ variant = "landing" }: ForestSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    const onReducedChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
    };
    reducedQuery.addEventListener("change", onReducedChange);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      root.dataset.failed = "true";
      reducedQuery.removeEventListener("change", onReducedChange);
      return;
    }

    const initialWidth = root.clientWidth || window.innerWidth;
    const initialHeight = root.clientHeight || window.innerHeight;
    const lowPower = initialWidth < 820;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
    renderer.setSize(initialWidth, initialHeight, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 90);

    const glowTexture = createGlowTexture();
    const rng = makeRng(90210);
    const pick = <T,>(arr: T[]): T => arr[Math.floor(rng() * arr.length)];

    // Everything is authored in voxel units; the root scales the diorama to 8 world units wide.
    const diorama = new THREE.Group();
    diorama.scale.setScalar(VOXEL_SCALE);
    diorama.position.set(TILE_MIN, 0, TILE_MIN);
    scene.add(diorama);

    const toWorld = (vx: number, vy: number, vz: number) =>
      new THREE.Vector3(
        TILE_MIN + vx * VOXEL_SCALE,
        vy * VOXEL_SCALE,
        TILE_MIN + vz * VOXEL_SCALE,
      );

    const voxelMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const warmGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false });

    // ---------- Floating island tile ----------
    const world = new VoxelBuilder();

    for (let ix = 0; ix < 16; ix++) {
      for (let iz = 0; iz < 16; iz++) {
        const h = hash3(ix, 0, iz);
        const grass = GRASS[Math.floor(((ix * 0.37 + iz * 0.61 + h * 0.9) % 1 + 1) % 1 * GRASS.length)];
        world.cell(ix, -1, iz, grass, 0.07);
        world.cell(ix, -2, iz, pick(DIRT), 0.08);

        const edge = Math.min(ix, iz, 15 - ix, 15 - iz);
        const depth = Math.max(
          0,
          Math.min(4, Math.floor(edge * 0.5 + h * 1.6 - 0.2)),
        );
        for (let layer = 0; layer < depth; layer++) {
          const isStone = layer >= 2 || hash3(ix, layer, iz) > 0.58;
          world.cell(
            ix,
            -3 - layer,
            iz,
            isStone ? ROCK[Math.floor(hash3(ix, layer + 5, iz) * ROCK.length)] : DIRT[Math.floor(hash3(ix, layer + 9, iz) * DIRT.length)],
            0.09,
          );
        }
      }
    }
    // A few hanging roots and deeper stalactites under the centre.
    for (let i = 0; i < 7; i++) {
      const rx = 4 + Math.floor(rng() * 8);
      const rz = 4 + Math.floor(rng() * 8);
      const len = 1 + Math.floor(rng() * 2);
      for (let l = 0; l < len; l++) {
        world.cell(rx, -7 - l, rz, l === 0 ? "#5a4130" : "#2f3a45", 0.1);
      }
    }

    // ---------- Tree species ----------
    const addCanopy = (
      cx: number,
      cy: number,
      cz: number,
      rx: number,
      ry: number,
      rz: number,
      palette: string[],
      threshold = 1,
    ) => {
      for (let ix = Math.floor(cx - rx); ix <= Math.ceil(cx + rx); ix++) {
        for (let iy = Math.floor(cy - ry); iy <= Math.ceil(cy + ry); iy++) {
          for (let iz = Math.floor(cz - rz); iz <= Math.ceil(cz + rz); iz++) {
            const px = ix + 0.5;
            const py = iy + 0.5;
            const pz = iz + 0.5;
            const dx = (px - cx) / rx;
            const dy = (py - cy) / ry;
            const dz = (pz - cz) / rz;
            const d = dx * dx + dy * dy + dz * dz;
            const noise = (hash3(px * 1.7, py * 2.1, pz * 1.3) - 0.5) * 0.22;
            if (d <= threshold + noise && py > 2.2) {
              const t = Math.min(1, Math.max(0, (dy + 1) / 2 * 0.7 + hash3(px, py, pz) * 0.36));
              const color = palette[Math.min(palette.length - 1, Math.floor(t * palette.length))];
              world.cell(ix, iy, iz, color, 0.1);
            }
          }
        }
      }
    };

    const addMaple = (
      tx: number,
      tz: number,
      trunkHeight: number,
      lobes: Array<[number, number, number, number, number, number]>,
      palette: string[],
    ) => {
      // 2x2 trunk with root flares.
      for (let y = 0; y < trunkHeight; y++) {
        for (const ox of [-0.5, 0.5]) {
          for (const oz of [-0.5, 0.5]) {
            world.box(tx + ox, y + 0.5, tz + oz, 1, 1, 1, TRUNK[Math.floor(hash3(tx + ox, y, tz + oz) * TRUNK.length)], 0.1);
          }
        }
      }
      for (const [ox, oz] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) {
        world.box(tx + ox * 1.15, 0.36, tz + oz * 1.15, 1.05, 0.72, 1.05, "#4c3425", 0.1);
      }
      // Stepped branches reaching into the lobes.
      world.box(tx - 1.5, trunkHeight - 0.1, tz + 0.4, 1.4, 0.8, 0.8, "#513827", 0.08);
      world.box(tx + 1.5, trunkHeight - 0.7, tz - 0.3, 1.4, 0.8, 0.8, "#4a3324", 0.08);
      world.box(tx + 0.2, trunkHeight - 0.3, tz + 1.5, 0.8, 0.8, 1.3, "#5a3e2b", 0.08);
      for (const [cx, cy, cz, rx, ry, rz] of lobes) {
        addCanopy(cx, cy, cz, rx, ry, rz, palette);
      }
    };

    const addPine = (tx: number, tz: number, tiers: Array<[number, number]>, trunkH: number) => {
      for (let y = 0; y < trunkH; y++) {
        for (const ox of [-0.5, 0.5]) {
          for (const oz of [-0.5, 0.5]) {
            world.box(tx + ox, y + 0.5, tz + oz, 1, 1, 1, TRUNK[Math.floor(hash3(tx + ox, y, tz + oz) * TRUNK.length)], 0.1);
          }
        }
      }
      tiers.forEach(([level, radius], tierIndex) => {
        const r = Math.ceil(radius) + 1;
        for (let dx = -r; dx <= r; dx++) {
          for (let dz = -r; dz <= r; dz++) {
            const manhattan = Math.abs(dx + 0.5) + Math.abs(dz + 0.5);
            const noise = (hash3(tx + dx, level, tz + dz) - 0.5) * 0.9;
            if (manhattan <= radius + noise) {
              const t = Math.min(1, Math.max(0, 1 - manhattan / (radius + 0.8) + (hash3(dx, level * 3, dz) - 0.5) * 0.28));
              const color = PINE_NAVY[Math.min(PINE_NAVY.length - 1, Math.floor(t * PINE_NAVY.length))];
              world.box(tx + dx + 0.5, level + tierIndex * 0.12 + 0.5, tz + dz + 0.5, 1, 1, 1, color, 0.1);
            }
          }
        }
      });
    };

    // Amber maple behind the easel.
    addMaple(4, 4, 5, [
      [4, 7.3, 4, 3.2, 2.5, 3.1],
      [2.1, 6.5, 4.8, 2.1, 1.9, 2.0],
      [6.2, 6.4, 3.1, 2.0, 1.8, 2.1],
      [4.7, 8.7, 5.0, 1.8, 1.4, 1.8],
    ], MAPLE_AMBER);

    // Tall teal pine at the back right.
    addPine(12, 3, [
      [4, 3.3],
      [5, 2.8],
      [7, 2.35],
      [8, 1.95],
      [10, 1.55],
      [11, 1.15],
      [12, 0.75],
    ], 4);

    // Smaller rust maple on the right.
    addMaple(13, 7, 4, [
      [13, 6.2, 7, 2.35, 1.9, 2.25],
      [11.4, 5.6, 7.4, 1.5, 1.4, 1.5],
      [14.2, 5.7, 6.2, 1.45, 1.35, 1.45],
    ], MAPLE_INDIGO);

    // Low berry bushes as a fourth vegetation layer.
    for (const [bx, bz, scale] of [[1.6, 8.6, 1], [14.6, 4.4, 0.9], [7.8, 1.2, 1.05]] as const) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          const h = 1 + Math.floor(hash3(bx + dx, 0, bz + dz) * 2 * scale);
          for (let l = 0; l < h; l++) {
            if (Math.abs(dx) + Math.abs(dz) + l * 0.5 <= 2.15) {
              world.box(bx + dx, 0.45 + l * 0.72, bz + dz, 0.9, 0.85, 0.9, pick(["#23346f", "#2c4287", "#36519e", "#1b2a5d"]), 0.1);
            }
          }
        }
      }
      world.box(bx + 0.4, 1.55, bz + 0.3, 0.35, 0.35, 0.35, "#f2c453", 0.04);
      world.box(bx - 0.6, 1.15, bz + 0.45, 0.3, 0.3, 0.3, "#9aa8ec", 0.04);
    }

    // ---------- Path stones, grass, flowers, cosy clutter ----------
    const pathStones: Array<[number, number, number, number, number]> = [
      [8.4, 15.25, 1.9, 1.5, 0.12],
      [8.85, 14.15, 1.75, 1.35, -0.18],
      [8.25, 13.05, 1.95, 1.45, 0.08],
      [8.75, 11.95, 1.6, 1.3, -0.1],
      [8.35, 10.95, 1.75, 1.35, 0.16],
    ];
    const stonePalette = ["#5b68a6", "#6f7cba", "#4c5994", "#7b88c4"];
    pathStones.forEach(([px, pz, sw, sd]) => {
      world.box(px, 0.08, pz, sw, 0.26, sd, pick(stonePalette), 0.08);
      world.box(px - sw * 0.3, 0.2, pz + sd * 0.28, 0.34, 0.18, 0.3, "#d9b44a", 0.08);
    });

    const exclusions: Array<[number, number, number]> = [
      [8.5, 8.5, 2.9],
      [12.9, 8.7, 2.7],
      [4.2, 6.2, 2.3],
      [5.9, 10.3, 2.0],
      [2.6, 12.0, 1.3],
      [13.4, 13.2, 1.9],
      [4, 4, 1.5],
      [12, 3, 1.5],
      [13, 7, 1.2],
      [1.6, 8.6, 1.4],
      [14.6, 4.4, 1.3],
      [7.8, 1.2, 1.4],
      ...pathStones.map(([px, pz]) => [px, pz, 1.25] as [number, number, number]),
    ];
    const isFree = (x: number, z: number) =>
      exclusions.every(([ex, ez, er]) => Math.hypot(x - ex, z - ez) > er);

    const addFlower = (x: number, z: number) => {
      const h = 0.55 + rng() * 0.4;
      const color = pick(FLOWERS);
      world.box(x, h / 2, z, 0.16, h, 0.16, "#3d8a4c", 0.08);
      world.box(x, h + 0.14, z, 0.36, 0.3, 0.36, color, 0.05);
      world.box(x, h + 0.14, z, 0.15, 0.12, 0.36, "#f4efe0", 0.02);
    };
    const addTuft = (x: number, z: number) => {
      const h = 0.34 + rng() * 0.5;
      world.box(x + (rng() - 0.5) * 0.3, h / 2, z + (rng() - 0.5) * 0.3, 0.3, h, 0.3, pick(GRASS), 0.1);
      if (rng() > 0.45) {
        world.box(x + (rng() - 0.5) * 0.45, h * 0.36, z + (rng() - 0.5) * 0.45, 0.26, h * 0.72, 0.26, pick(GRASS), 0.1);
      }
    };
    const addMushroom = (x: number, z: number, scale: number) => {
      world.box(x, 0.36 * scale, z, 0.28 * scale, 0.72 * scale, 0.28 * scale, "#e8d8b8", 0.04);
      world.box(x, 0.84 * scale, z, 0.86 * scale, 0.3 * scale, 0.86 * scale, "#4f5fb8", 0.07);
      world.box(x + 0.2 * scale, 1.0 * scale, z - 0.16 * scale, 0.16 * scale, 0.08 * scale, 0.16 * scale, "#ffe08a", 0.02);
      world.box(x - 0.22 * scale, 1.0 * scale, z + 0.14 * scale, 0.14 * scale, 0.08 * scale, 0.14 * scale, "#ffe08a", 0.02);
    };
    (
      [
        [2.1, 13.5, 1.05],
        [2.75, 13.95, 0.7],
        [14.5, 10.2, 0.95],
        [14.2, 9.75, 0.62],
        [1.25, 5.4, 0.9],
      ] as Array<[number, number, number]>
    ).forEach(([x, z, s]) => addMushroom(x, z, s));

    for (let ix = 0; ix < 16; ix++) {
      for (let iz = 0; iz < 16; iz++) {
        const x = ix + 0.5;
        const z = iz + 0.5;
        if (!isFree(x, z)) continue;
        const roll = rng();
        if (roll < 0.5) addTuft(x, z);
        else if (roll < 0.64) addFlower(x, z);
        else if (roll < 0.7) world.box(x, 0.11, z, 0.36, 0.16, 0.3, pick(MAPLE_AMBER.slice(0, 4)), 0.06);
      }
    }
    // Extra grass along the outer rim for a soft silhouette.
    for (let i = 0; i < 16; i++) {
      if (rng() > 0.35) addTuft(0.35 + rng() * 0.3, i + 0.5);
      if (rng() > 0.35) addTuft(15.35 + rng() * 0.3, i + 0.5);
      if (rng() > 0.35) addTuft(i + 0.5, 0.35 + rng() * 0.3);
      if (rng() > 0.35) addTuft(i + 0.5, 15.35 + rng() * 0.3);
    }

    diorama.add(world.build(voxelMat));

    // ---------- Campfire ring and charred logs ----------
    const fire = new VoxelBuilder();
    const stoneRing = 11;
    for (let i = 0; i < stoneRing; i++) {
      const a = (i / stoneRing) * TAU + 0.2;
      const radius = 1.65 + (rng() - 0.5) * 0.18;
      const sx = 0.7 + rng() * 0.35;
      fire.box(
        8.5 + Math.cos(a) * radius,
        0.28,
        8.5 + Math.sin(a) * radius,
        sx,
        0.56 + rng() * 0.22,
        sx * (0.8 + rng() * 0.3),
        pick(["#8e949f", "#a8adb6", "#737a86", "#b7bac1"]),
        0.08,
      );
    }
    fire.box(8.5, 0.38, 8.5, 2.1, 0.42, 0.45, "#3c2a1f", 0.08);
    fire.box(8.5, 0.42, 8.55, 0.45, 0.42, 2.2, "#4a3526", 0.08);
    fire.box(8.05, 0.55, 8.15, 0.8, 0.36, 0.8, "#2c2018", 0.06);
    diorama.add(fire.build(voxelMat));

    // ---------- Easel with a tiny night-landscape painting ----------
    const easel = new THREE.Group();
    easel.position.set(4.2, 0, 6.2);
    easel.rotation.y = 0.62;
    diorama.add(easel);
    {
      const e = new VoxelBuilder();
      const woodA = "#3d4276";
      const woodB = "#303460";
      const woodC = "#4b5089";
      for (const side of [-1.85, 1.85]) {
        e.box(side, 2.7, 0, 0.36, 5.4, 0.36, side === -1.85 ? woodA : woodB, 0.07);
        e.box(side, 0.95, 0.05, 0.46, 0.28, 0.5, woodC, 0.06);
      }
      e.box(0, 2.0, -1.35, 0.36, 4.0, 0.36, woodB, 0.07);
      e.box(0, 2.95, -0.68, 0.3, 0.3, 1.45, woodA, 0.06);
      e.box(0, 2.0, 0.48, 4.5, 0.34, 0.86, woodC, 0.07);
      e.box(0, 1.84, 0.82, 4.5, 0.2, 0.25, woodB, 0.05);
      e.box(0, 5.35, 0.05, 4.35, 0.34, 0.4, woodA, 0.06);
      // Canvas and frame.
      e.box(0, 3.85, 0.2, 4.9, 3.9, 0.22, "#2c315c", 0.05);
      e.box(0, 3.85, 0.33, 4.36, 3.36, 0.16, "#efe2c8", 0.03);
      const art = [
        ["#121a44", "#121a44", "#f5c453", "#121a44", "#1d2b63", "#121a44"],
        ["#19245a", "#f7ead0", "#e8b23f", "#1b2862", "#27377a", "#141f4e"],
        ["#2b2f74", "#1d2b63", "#2c3f8b", "#3a50a4", "#4f68bd", "#1a2860"],
        ["#18255a", "#28387d", "#8ea2e6", "#c7d2f7", "#6f86d2", "#3a50a4"],
        ["#101a46", "#0d153b", "#e7b23f", "#18255a", "#6f86d2", "#0d153b"],
      ];
      const tile = 0.54;
      art.forEach((row, r) => {
        row.forEach((color, c) => {
          e.box(
            (c - 2.5) * tile,
            3.85 + (2 - r) * tile + 0.32,
            0.425,
            tile + 0.015,
            tile + 0.015,
            0.07,
            color,
            0.02,
          );
        });
      });
      // Paint pots and brush resting on the tray.
      const potColors = ["#f2ca52", "#5c6bc0", "#9fb0ee"];
      potColors.forEach((color, i) => {
        e.box(-1.55 + i * 0.66, 2.48, 0.72, 0.46, 0.46, 0.46, color, 0.04);
        e.box(-1.55 + i * 0.66, 2.74, 0.72, 0.3, 0.08, 0.3, "#efe2c8", 0.01);
      });
      e.box(0.62, 2.52, 0.75, 0.18, 0.18, 1.15, woodC, 0.04);
      e.box(0.62, 2.52, 1.34, 0.26, 0.26, 0.36, "#7f8ce0", 0.04);
      easel.add(e.build(voxelMat));
    }

    // ---------- The seated maker ----------
    const maker = new THREE.Group();
    maker.position.set(12.9, 0, 8.7);
    maker.rotation.y = -0.35;
    maker.scale.setScalar(0.76);
    diorama.add(maker);

    const cardigan = "#3d4c99";
    const cardiganDark = "#2d3977";
    const cardiganLight = "#5062b6";
    const shirt = "#ead9b7";
    const trousers = "#1e2b55";
    const trousersDark = "#162046";
    const skin = "#d3a17f";
    const skinShade = "#b98567";
    const hair = "#b3bbb6";
    const hairDark = "#99a39e";
    const hairLight = "#c9cfcb";
    const beard = "#aab2ad";
    const boot = "#2f2c4d";
    const bootSole = "#1b1930";

    {
      // Stool and legs stay planted.
      const b = new VoxelBuilder();
      b.box(0, 1.82, -0.1, 3.95, 0.48, 2.7, "#3f3a6e", 0.07);
      b.box(0, 2.1, -0.1, 4.05, 0.14, 2.8, "#4c4682", 0.06);
      for (const lx of [-1.55, 1.55]) {
        for (const lz of [-1.0, 0.75]) {
          b.box(lx, 0.76, lz, 0.5, 1.52, 0.5, "#322d5b", 0.07);
        }
      }
      b.box(0, 0.8, 0.78, 3.1, 0.34, 0.34, "#383260", 0.06);

      // Hips, thighs, shins, boots.
      b.box(0, 2.78, 0.0, 3.35, 1.2, 2.25, trousers, 0.06);
      b.box(0, 3.32, 0.02, 3.45, 0.32, 2.3, "#2a2448", 0.05);
      b.box(0, 3.34, 1.19, 0.52, 0.34, 0.16, "#ffd76a", 0.02);
      for (const side of [-1, 1]) {
        const tx = side * 0.86;
        b.box(tx, 2.74, 1.3, 1.38, 1.2, 2.2, trousers, 0.07);
        b.box(tx, 3.28, 1.22, 1.1, 0.22, 1.55, "#2b3b70", 0.05);
        b.box(tx, 1.34, 2.34, 1.16, 1.95, 1.12, trousersDark, 0.06);
        b.box(tx, 0.96, 2.34, 1.22, 0.36, 1.2, "#32467f", 0.05);
        b.box(tx, 0.5, 2.55, 1.26, 0.86, 1.82, boot, 0.07);
        b.box(tx, 0.95, 2.38, 1.3, 0.28, 1.3, "#45416f", 0.05);
        b.box(tx, 0.05, 2.6, 1.32, 0.2, 1.9, bootSole, 0.04);
        b.box(tx, 0.5, 3.42, 0.92, 0.34, 0.26, "#4f4a7e", 0.04);
      }
      maker.add(b.build(voxelMat));
    }

    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 2.9, 0);
    maker.add(torsoGroup);
    let rightHandGroup: THREE.Group;
    {
      const b = new VoxelBuilder();
      // Torso, cardigan shaping.
      b.box(0, 1.68, 0, 3.55, 3.1, 2.3, cardigan, 0.06);
      b.box(0, 0.22, 0, 3.7, 0.42, 2.38, cardiganDark, 0.05);
      b.box(0, 2.0, 1.17, 1.28, 2.15, 0.2, shirt, 0.04);
      for (const side of [-1, 1]) {
        b.box(side * 0.92, 2.05, 1.2, 0.34, 2.05, 0.24, cardiganDark, 0.05);
        b.box(side * 0.95, 2.2, 1.17, 0.5, 0.24, 0.3, cardiganLight, 0.04);
        b.box(side * 1.18, 0.92, 1.18, 0.98, 0.72, 0.2, cardiganDark, 0.05);
        b.box(side * 1.18, 1.22, 1.2, 0.98, 0.14, 0.24, cardiganLight, 0.04);
      }
      for (let i = 0; i < 3; i++) {
        b.box(0.57, 2.28 - i * 0.56, 1.23, 0.26, 0.26, 0.14, "#4d2d23", 0.02);
      }
      // Chunky cream scarf and hanging end.
      b.box(0, 3.46, 0.02, 3.85, 0.86, 2.5, shirt, 0.05);
      b.box(0, 3.95, 0.1, 3.35, 0.34, 2.2, "#f0e2c5", 0.04);
      b.box(1.15, 2.56, 1.32, 0.92, 1.85, 0.48, shirt, 0.05);
      b.box(1.15, 1.72, 1.34, 0.92, 0.22, 0.5, "#d3b98e", 0.03);
      b.box(1.15, 2.9, 1.34, 0.92, 0.18, 0.5, "#d3b98e", 0.03);

      // Arms forming a lap frame, cream cuffs.
      for (const side of [-1, 1]) {
        const ax = side * 2.13;
        b.box(ax, 2.22, 0.14, 1.06, 2.5, 1.32, cardiganDark, 0.06);
        b.box(ax, 3.42, 0.14, 1.22, 0.5, 1.4, cardigan, 0.05);
        b.box(ax, 1.0, 1.16, 1.06, 1.06, 2.2, cardiganDark, 0.06);
        b.box(ax, 1.0, 2.06, 1.14, 1.14, 0.48, shirt, 0.04);
      }
      // Left hand resting on the book.
      b.box(-2.13, 1.0, 2.55, 0.96, 0.96, 0.94, skin, 0.04);

      // Sketchbook on the lap.
      b.box(0, 0.62, 1.88, 2.72, 0.28, 1.96, "#273a78", 0.04);
      b.box(0, 0.8, 1.88, 2.46, 0.2, 1.76, "#f1e5c9", 0.03);
      b.box(0.52, 0.93, 1.78, 0.22, 0.06, 1.08, "#f2c453", 0.02);
      b.box(-0.72, 0.93, 2.03, 1.05, 0.04, 0.06, "#8c98c8", 0.02);
      b.box(-0.72, 0.93, 1.78, 1.05, 0.04, 0.06, "#9c917d", 0.02);

      torsoGroup.add(b.build(voxelMat));

      rightHandGroup = new THREE.Group();
      rightHandGroup.position.set(2.13, 1.0, 2.5);
      const h = new VoxelBuilder();
      h.box(0, 0, 0, 0.96, 0.96, 0.94, skin, 0.04);
      h.box(-0.65, 0.22, 0.26, 1.34, 0.22, 0.22, "#e3ad49", 0.03);
      h.box(-1.33, 0.22, 0.26, 0.24, 0.22, 0.22, "#2e2622", 0.02);
      h.box(-1.45, 0.22, 0.26, 0.14, 0.12, 0.12, "#f2dbc0", 0.02);
      h.box(0.05, 0.22, 0.26, 0.16, 0.22, 0.22, "#a8b4ee", 0.02);
      rightHandGroup.add(h.build(voxelMat));
      torsoGroup.add(rightHandGroup);
    }

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 3.58, 0.12);
    torsoGroup.add(headGroup);
    {
      const b = new VoxelBuilder();
      b.box(0, 0.2, 0, 1.5, 0.85, 1.5, skinShade, 0.04);
      b.box(0, 1.32, 0.08, 2.65, 2.65, 2.38, skin, 0.035);
      // Cheek warmth and ears.
      b.box(-0.82, 1.08, 1.25, 0.62, 0.52, 0.16, "#cf997a", 0.03);
      b.box(0.82, 1.08, 1.25, 0.62, 0.52, 0.16, "#cf997a", 0.03);
      for (const side of [-1, 1]) {
        b.box(side * 1.49, 1.36, 0.08, 0.34, 0.68, 0.62, skinShade, 0.04);
      }
      // Beard, chin, moustache.
      b.box(0, 0.55, 0.52, 2.58, 1.02, 1.46, beard, 0.06);
      b.box(0, 0.42, 1.16, 1.86, 0.88, 0.46, "#b6beb9", 0.05);
      for (const side of [-1, 1]) {
        b.box(side * 1.2, 0.98, 0.62, 0.32, 1.1, 0.92, beard, 0.05);
      }
      b.box(0, 1.0, 1.36, 1.7, 0.32, 0.28, "#c1c8c3", 0.05);
      b.box(0, 0.82, 1.34, 0.6, 0.18, 0.16, "#6c4a3e", 0.02);
      b.box(0, 1.3, 1.5, 0.54, 0.6, 0.54, skinShade, 0.03);

      // Salt-and-pepper hair.
      b.box(0, 2.82, 0.0, 2.82, 0.52, 2.56, hair, 0.07);
      b.box(0, 2.48, 1.05, 2.66, 0.46, 0.48, hair, 0.06);
      for (const side of [-1, 1]) {
        b.box(side * 1.4, 1.92, -0.34, 0.42, 1.3, 1.52, hairDark, 0.06);
        b.box(side * 1.27, 1.04, 0.94, 0.28, 0.66, 0.38, hairDark, 0.05);
      }
      b.box(0, 1.6, -1.02, 2.7, 2.0, 0.46, hairDark, 0.06);
      b.box(-0.7, 3.11, 0.35, 0.64, 0.16, 0.7, hairLight, 0.04);
      b.box(0.55, 3.1, -0.35, 0.7, 0.16, 0.8, hairLight, 0.04);
      b.box(1.1, 2.36, 1.05, 0.42, 0.4, 0.42, hairDark, 0.03);

      // Glasses frames, dark frames with visible eyes.
      for (const side of [-1, 1]) {
        const gx = side * 0.68;
        b.box(gx, 1.86, 1.35, 1.02, 0.16, 0.18, "#1c2429", 0.02);
        b.box(gx, 1.22, 1.35, 1.02, 0.16, 0.18, "#1c2429", 0.02);
        b.box(side * 1.18, 1.54, 1.35, 0.16, 0.8, 0.18, "#1c2429", 0.02);
        b.box(side * 0.18, 1.54, 1.35, 0.16, 0.8, 0.18, "#1c2429", 0.02);
        b.box(gx - 0.06, 1.54, 1.285, 0.34, 0.34, 0.14, "#1d2628", 0.02);
        b.box(gx - 0.02, 1.62, 1.3, 0.12, 0.12, 0.16, "#e6efe9", 0.02);
        b.box(side * 1.38, 1.62, 0.58, 0.16, 0.16, 1.56, "#1c2429", 0.02);
      }
      b.box(0, 1.58, 1.35, 0.44, 0.16, 0.18, "#1c2429", 0.02);

      headGroup.add(b.build(voxelMat));
    }

    // ---------- Curled cat by the fire ----------
    const cat = new THREE.Group();
    cat.position.set(5.9, 0, 10.3);
    cat.rotation.y = 0.58;
    diorama.add(cat);
    {
      const b = new VoxelBuilder();
      const cream = "#ead2ad";
      const creamLight = "#f2e0c2";
      const ginger = "#d9a84a";
      const gingerDark = "#bd8b3a";
      b.box(0, 0.76, 0, 3.2, 1.42, 2.1, cream, 0.05);
      b.box(0.72, 0.82, -0.06, 1.86, 1.46, 2.16, ginger, 0.06);
      b.box(1.72, 0.48, 0.86, 1.05, 0.44, 0.48, gingerDark, 0.05);
      b.box(0.82, 0.46, 1.0, 1.0, 0.42, 0.46, ginger, 0.05);
      b.box(-1.36, 1.28, 0.38, 1.62, 1.56, 1.56, cream, 0.05);
      b.box(-0.96, 1.76, 0.14, 0.86, 0.52, 1.2, ginger, 0.05);
      b.box(-1.86, 2.15, 0.24, 0.46, 0.58, 0.36, ginger, 0.05);
      b.box(-0.86, 2.15, 0.24, 0.46, 0.58, 0.36, ginger, 0.05);
      b.box(-1.86, 2.1, 0.42, 0.22, 0.3, 0.12, "#e8c79a", 0.02);
      b.box(-0.86, 2.1, 0.42, 0.22, 0.3, 0.12, "#e8c79a", 0.02);
      b.box(-1.36, 1.1, 1.18, 0.84, 0.46, 0.26, creamLight, 0.03);
      b.box(-1.36, 1.22, 1.34, 0.2, 0.16, 0.12, "#c9a27a", 0.02);
      b.box(-1.76, 1.46, 1.14, 0.34, 0.1, 0.1, "#3a2a25", 0.02);
      b.box(-0.96, 1.46, 1.14, 0.34, 0.1, 0.1, "#3a2a25", 0.02);
      b.box(-0.9, 0.3, 0.95, 0.46, 0.56, 0.92, creamLight, 0.04);
      b.box(-1.3, 0.3, 0.86, 0.44, 0.54, 0.86, cream, 0.04);
      b.box(-0.55, 0.3, 0.86, 0.44, 0.54, 0.86, cream, 0.04);
      cat.add(b.build(voxelMat));
    }

    // ---------- Lantern, books and mug ----------
    const lanternGroup = new THREE.Group();
    lanternGroup.position.set(2.6, 0, 12.0);
    diorama.add(lanternGroup);
    {
      const b = new VoxelBuilder();
      b.box(0, 0.2, 0, 1.55, 0.4, 1.55, "#2b3058", 0.06);
      b.box(0, 0.48, 0, 1.2, 0.2, 1.2, "#20254a", 0.04);
      for (const sx of [-0.62, 0.62]) {
        for (const sz of [-0.62, 0.62]) {
          b.box(sx, 1.15, sz, 0.2, 1.5, 0.2, "#1c2144", 0.04);
        }
      }
      b.box(0, 1.98, 0, 1.68, 0.34, 1.68, "#262b52", 0.05);
      b.box(0, 2.24, 0, 1.05, 0.22, 1.05, "#3a4070", 0.04);
      b.box(0, 2.48, 0, 0.36, 0.34, 0.36, "#303444", 0.04);
      b.box(0, 1.18, 0, 1.08, 1.3, 1.08, "#ffd27a", 0.0);
      lanternGroup.add(b.build(voxelMat));
    }

    const books = new THREE.Group();
    books.position.set(13.35, 0, 13.15);
    books.rotation.y = -0.38;
    diorama.add(books);
    {
      const b = new VoxelBuilder();
      b.box(0, 0.3, 0, 2.9, 0.6, 2.05, "#2c3d7a", 0.04);
      b.box(0, 0.3, 1.04, 2.62, 0.42, 0.14, "#eadfc4", 0.02);
      b.box(0, 0.9, 0.06, 2.6, 0.52, 1.88, "#c99a36", 0.04);
      b.box(0.1, 0.9, 1.02, 2.32, 0.36, 0.14, "#eadfc4", 0.02);
      b.box(-0.05, 1.4, 0.02, 2.32, 0.48, 1.7, "#4653a0", 0.04);
      b.box(0, 1.4, 0.88, 2.05, 0.34, 0.14, "#f0e4ca", 0.02);
      b.box(0.25, 2.02, 0.02, 1.0, 1.04, 1.0, "#ece1cf", 0.03);
      b.box(0.25, 2.55, 0.02, 0.86, 0.08, 0.86, "#332a4d", 0.02);
      b.box(0.25, 2.18, 0.02, 1.04, 0.26, 1.04, "#f2c453", 0.03);
      b.box(0.83, 2.12, 0.02, 0.22, 0.72, 0.46, "#ece1cf", 0.03);
      b.box(0.83, 2.12, 0.02, 0.12, 0.44, 0.26, "#161b3a", 0.0);
      books.add(b.build(voxelMat));
    }

    // ---------- Lights ----------
    const hemi = new THREE.HemisphereLight(0xc6d2ff, 0x262c5c, 1.28);
    scene.add(hemi);
    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xe8f0ff, 1.45);
    keyLight.position.set(-7, 12, 7);
    keyLight.target.position.set(0, 1.6, 0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(lowPower ? 1024 : 2048, lowPower ? 1024 : 2048);
    keyLight.shadow.camera.left = -8.5;
    keyLight.shadow.camera.right = 8.5;
    keyLight.shadow.camera.top = 8.5;
    keyLight.shadow.camera.bottom = -8.5;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 40;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.03;
    scene.add(keyLight);
    scene.add(keyLight.target);
    const fillLight = new THREE.DirectionalLight(0x8f9cff, 0.42);
    fillLight.position.set(7, 5, -8);
    scene.add(fillLight);

    const fireLight = new THREE.PointLight(0xffcf6a, 7.2, 12, 2);
    fireLight.position.copy(toWorld(8.5, 2.1, 8.5));
    scene.add(fireLight);
    const lanternLight = new THREE.PointLight(0xffd276, 2.8, 7.5, 2);
    lanternLight.position.copy(toWorld(2.6, 1.6, 12.0));
    scene.add(lanternLight);

    // Soft additive halos around the two warm sources.
    const fireGlowMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffc95a,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const fireGlow = new THREE.Sprite(fireGlowMat);
    fireGlow.position.copy(toWorld(8.5, 1.45, 8.5));
    fireGlow.scale.set(3.8, 3.8, 1);
    scene.add(fireGlow);
    const lanternGlowMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffd47a,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const lanternGlow = new THREE.Sprite(lanternGlowMat);
    lanternGlow.position.copy(toWorld(2.6, 1.45, 12.0));
    lanternGlow.scale.set(2.1, 2.1, 1);
    scene.add(lanternGlow);

    // ---------- Fire, embers and smoke ----------
    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    const fireGroup = new THREE.Group();
    fireGroup.position.set(8.5, 0, 8.5);
    diorama.add(fireGroup);

    const flameSpecs: Array<{
      x: number;
      y: number;
      z: number;
      size: number;
      color: number;
      phase: number;
      speed: number;
      amp: number;
    }> = [
      { x: 0, y: 0.95, z: 0, size: 0.86, color: 0xffd45e, phase: 0.2, speed: 8.4, amp: 0.16 },
      { x: -0.42, y: 0.78, z: 0.12, size: 0.68, color: 0xffc247, phase: 1.4, speed: 9.7, amp: 0.2 },
      { x: 0.38, y: 0.84, z: -0.1, size: 0.66, color: 0xffcf55, phase: 2.5, speed: 10.6, amp: 0.18 },
      { x: -0.02, y: 1.42, z: 0.04, size: 0.56, color: 0xffe58a, phase: 0.8, speed: 11.2, amp: 0.2 },
      { x: 0.08, y: 1.86, z: -0.03, size: 0.4, color: 0xfff2b8, phase: 3.2, speed: 12.4, amp: 0.24 },
      { x: 0.05, y: 0.72, z: -0.3, size: 0.62, color: 0xf5b83a, phase: 4.1, speed: 8.9, amp: 0.16 },
    ];
    const flames = flameSpecs.map((spec) => {
      const mat = new THREE.MeshBasicMaterial({ color: spec.color, toneMapped: false });
      const mesh = new THREE.Mesh(cubeGeo, mat);
      mesh.position.set(spec.x, spec.y, spec.z);
      mesh.scale.setScalar(spec.size);
      fireGroup.add(mesh);
      return { ...spec, mesh, mat };
    });

    const embers = Array.from({ length: lowPower ? 7 : 11 }).map(() => {
      const mat = new THREE.MeshBasicMaterial({
        color: pick([0xffd76a, 0xffc247, 0xffec9c, 0xf5bb42]),
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(cubeGeo, mat);
      const size = 0.16 + rng() * 0.16;
      mesh.scale.setScalar(size);
      fireGroup.add(mesh);
      return {
        mesh,
        size,
        ox: (rng() - 0.5) * 0.8,
        oz: (rng() - 0.5) * 0.8,
        phase: rng(),
        speed: 0.22 + rng() * 0.16,
        drift: 0.5 + rng() * 0.6,
      };
    });

    // ---------- Falling leaves and fireflies ----------
    const leafPalette = ["#f2ca52", "#e3b23c", "#ffdd72", "#7b87db", "#b8c1f0"];
    const fallingLeaves = Array.from({ length: lowPower ? 5 : 9 }).map((_, i) => {
      const mat = new THREE.MeshLambertMaterial({
        color: leafPalette[i % leafPalette.length],
      });
      const mesh = new THREE.Mesh(cubeGeo, mat);
      const size = 0.26 + rng() * 0.16;
      diorama.add(mesh);
      return {
        mesh,
        size,
        baseX: 1.5 + rng() * 12.5,
        baseZ: 1.2 + rng() * 11.5,
        offset: rng(),
        speed: 0.055 + rng() * 0.035,
        sway: 0.6 + rng() * 0.9,
      };
    });

    const fireflyCount = lowPower ? 14 : 22;
    const fireflyPositions = new Float32Array(fireflyCount * 3);
    const fireflyColors = new Float32Array(fireflyCount * 3);
    const fireflySeeds: Array<{ x: number; y: number; z: number; phase: number; speed: number }> = [];
    const fMint = new THREE.Color("#9fb0ff");
    const fAmber = new THREE.Color("#ffd76a");
    for (let i = 0; i < fireflyCount; i++) {
      const vx = 1 + rng() * 14;
      const vy = 1.2 + rng() * 6.4;
      const vz = 1 + rng() * 14;
      const wp = toWorld(vx, vy, vz);
      const phase = rng() * TAU;
      const speed = 0.3 + rng() * 0.5;
      fireflySeeds.push({ x: wp.x, y: wp.y, z: wp.z, phase, speed });
      fireflyPositions[i * 3] = wp.x;
      fireflyPositions[i * 3 + 1] = wp.y;
      fireflyPositions[i * 3 + 2] = wp.z;
      const c = rng() > 0.4 ? fMint : fAmber;
      fireflyColors[i * 3] = c.r;
      fireflyColors[i * 3 + 1] = c.g;
      fireflyColors[i * 3 + 2] = c.b;
    }
    const fireflyGeo = new THREE.BufferGeometry();
    fireflyGeo.setAttribute("position", new THREE.BufferAttribute(fireflyPositions, 3));
    fireflyGeo.setAttribute("color", new THREE.BufferAttribute(fireflyColors, 3));
    const fireflyMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTexture,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      sizeAttenuation: true,
      fog: false,
    });
    scene.add(new THREE.Points(fireflyGeo, fireflyMat));

    // ---------- Camera rig ----------
    const camDir = new THREE.Vector3(1, 1.12, 1).normalize();
    const camDist = 30;
    const baseTarget = new THREE.Vector3(0, 2.25, 0);
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      if (reduced || event.pointerType === "touch") return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let viewZoom = 1;
    const applyFrustum = () => {
      const width = root.clientWidth || window.innerWidth;
      const height = root.clientHeight || window.innerHeight;
      const aspect = width / Math.max(1, height);
      const narrow = width < 820;
      const quiet = variant === "quiet";
      let frustumW: number;
      let frustumH: number;
      let cx: number;
      let cy: number;
      if (narrow) {
        frustumW = 10.0;
        frustumH = frustumW / aspect;
        cx = 0.52;
        cy = 0.35;
      } else if (quiet) {
        frustumH = 15.4;
        frustumW = frustumH * aspect;
        cx = 0.56;
        cy = 0.5;
      } else {
        frustumH = 15.4;
        frustumW = frustumH * aspect;
        cx = 0.72;
        cy = 0.5;
      }
      camera.left = -cx * frustumW;
      camera.right = (1 - cx) * frustumW;
      camera.top = cy * frustumH;
      camera.bottom = -(1 - cy) * frustumH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 2),
      );
      renderer.setSize(width, height, false);
    };
    applyFrustum();
    const resizeObserver = new ResizeObserver(applyFrustum);
    resizeObserver.observe(root);

    let elapsed = 0;
    let lastFrame = performance.now();
    let frame = 0;

    root.dataset.ready = "true";

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
      lastFrame = now;
      if (!reduced) elapsed += dt;
      const t = reduced ? 0 : elapsed;
      const width = root.clientWidth || window.innerWidth;
      const height = root.clientHeight || window.innerHeight;
      const narrow = width < 820;

      // Camera: isometric framing with a barely-there drift, pointer parallax and scroll pull-back.
      const driftAmp = variant === "quiet" ? 0.35 : 1;
      const tx = baseTarget.x - pointer.x * 0.16 + Math.sin(t * 0.11) * 0.1 * driftAmp;
      const ty = baseTarget.y + pointer.y * 0.1 + Math.sin(t * 0.075 + 0.7) * 0.05 * driftAmp;
      camera.position.set(tx, ty, 0).addScaledVector(camDir, camDist);
      camera.lookAt(tx, ty, 0);

      let scrollZoom = 1;
      if (variant === "landing" && !reduced) {
        const scroll = Math.min(1.1, window.scrollY / Math.max(1, height));
        scrollZoom = 1 - scroll * 0.045;
      }
      const zoomTarget = scrollZoom * (narrow && !reduced ? 1 + Math.sin(t * 0.09) * 0.004 : 1);
      viewZoom += (zoomTarget - viewZoom) * (reduced ? 1 : 1 - Math.exp(-dt * 2));
      if (Math.abs(camera.zoom - viewZoom) > 0.00005) {
        camera.zoom = viewZoom;
        camera.updateProjectionMatrix();
      }

      // Fire flicker.
      flames.forEach((f) => {
        const wave = Math.sin(t * f.speed + f.phase) * 0.5 + Math.sin(t * f.speed * 1.73 + f.phase * 2) * 0.28;
        const scale = f.size * (1 + wave * 0.2);
        f.mesh.scale.set(scale, scale * (1.0 + wave * 0.35), scale);
        f.mesh.position.y = f.y + wave * f.amp * 0.5;
        f.mesh.rotation.y = Math.sin(t * 1.3 + f.phase) * 0.25;
      });
      fireLight.intensity = 7.2 + Math.sin(t * 8.3) * 0.45 + Math.sin(t * 15.7) * 0.2;
      fireGlowMat.opacity = 0.31 + Math.sin(t * 7.6) * 0.025 + Math.sin(t * 13.1) * 0.012;
      lanternLight.intensity = 2.8 + Math.sin(t * 2.8) * 0.14;
      lanternGlowMat.opacity = 0.4 + Math.sin(t * 2.2) * 0.025;

      // Embers rise and shrink in short loops.
      embers.forEach((e) => {
        const p = (t * e.speed + e.phase) % 1;
        e.mesh.position.set(
          e.ox + Math.sin(p * 6 + e.phase * 9) * e.drift * p,
          0.9 + p * 4.6,
          e.oz + Math.cos(p * 5 + e.phase * 7) * e.drift * p * 0.8,
        );
        e.mesh.scale.setScalar(e.size * (1 - p * 0.72) * (0.6 + Math.sin(Math.min(1, p * 5) * Math.PI * 0.5) * 0.4));
        e.mesh.rotation.y = p * 3 + e.phase;
      });

      // Occasional falling leaves.
      fallingLeaves.forEach((leaf) => {
        const p = (t * leaf.speed + leaf.offset) % 1;
        leaf.mesh.position.set(
          leaf.baseX + Math.sin(p * 8 + leaf.offset * 12) * leaf.sway,
          11.5 - p * 11.1,
          leaf.baseZ + Math.cos(p * 6 + leaf.offset * 9) * leaf.sway * 0.6,
        );
        leaf.mesh.scale.set(leaf.size, leaf.size * 0.38, leaf.size * 0.78);
        leaf.mesh.rotation.set(p * 5.2 + leaf.offset, p * 3.3, p * 4.1);
      });

      // Seated maker: breath, a slow look around and a small sketching hand.
      torsoGroup.scale.y = 1 + Math.sin(t * 0.95) * 0.008;
      headGroup.rotation.x = 0.03 + Math.sin(t * 0.6) * 0.024;
      headGroup.rotation.y = Math.sin(t * 0.4 + 1) * 0.07;
      rightHandGroup.position.x = 2.13 + Math.sin(t * 2.1) * 0.07;
      rightHandGroup.position.y = 1.0 + Math.sin(t * 2.1 + 1.2) * 0.045;
      rightHandGroup.position.z = 2.5 + Math.sin(t * 3.0) * 0.035;
      cat.scale.y = 1 + Math.sin(t * 1.25) * 0.018;

      // Fireflies loop around the clearing.
      for (let i = 0; i < fireflySeeds.length; i++) {
        const seed = fireflySeeds[i];
        fireflyPositions[i * 3] = seed.x + Math.sin(t * seed.speed + seed.phase) * 0.42;
        fireflyPositions[i * 3 + 1] =
          seed.y + Math.sin(t * seed.speed * 0.8 + seed.phase * 1.7) * 0.26;
        fireflyPositions[i * 3 + 2] =
          seed.z + Math.cos(t * seed.speed * 0.65 + seed.phase) * 0.36;
      }
      fireflyGeo.attributes.position.needsUpdate = true;
      fireflyMat.opacity = 0.72 + Math.sin(t * 1.15) * 0.1;

      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      delete root.dataset.ready;
      reducedQuery.removeEventListener("change", onReducedChange);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      scene.traverse((object) => {
        const withGeometry = object as THREE.Mesh;
        if (withGeometry.geometry) withGeometry.geometry.dispose();
        const material = (object as THREE.Mesh).material;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else if (material) material.dispose();
      });
      glowTexture.dispose();
      renderer.dispose();
    };
    // The diorama is built once per variant.
  }, [variant]);

  return (
    <div
      ref={rootRef}
      className={`forest-scene ${variant === "quiet" ? "forest-scene--quiet" : ""}`}
    >
      <div className="forest-scene-fallback" aria-hidden="true" />
      <canvas ref={canvasRef} className="forest-scene-canvas" aria-hidden="true" />
      <div className="forest-scene-shade" aria-hidden="true" />
    </div>
  );
}
