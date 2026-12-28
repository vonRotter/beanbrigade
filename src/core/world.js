import * as THREE from 'three';
import { COLORS, toon, sharedGeo, faceted } from './palette.js';

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function addLights(scene, { size = 30, target = new THREE.Vector3(), dir = new THREE.Vector3(-0.5, 1, 0.6) } = {}) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0x9ad48a, 1.5);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff2dd, 1.9);
  sun.position.copy(target).add(dir.clone().normalize().multiplyScalar(40));
  sun.target.position.copy(target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera;
  c.left = -size; c.right = size; c.top = size; c.bottom = -size;
  c.near = 1; c.far = 120;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  return { hemi, sun };
}

/** Screen-space vertical gradient used as scene.background. */
export function skyTexture(top = '#7fd3ff', bottom = '#fff1d6') {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const ico = (r, d = 0) => sharedGeo(`ico${r}|${d}`, () => faceted(new THREE.IcosahedronGeometry(r, d)));
const sph = (r) => sharedGeo(`wsph${r}`, () => new THREE.SphereGeometry(r, 16, 12));

export function makeTree(rand = Math.random, scale = 1, leafColors = null) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(sharedGeo('trunk', () => new THREE.CylinderGeometry(0.22, 0.32, 1.6, 8)), toon(COLORS.trunk));
  trunk.position.y = 0.8;
  trunk.castShadow = true;
  g.add(trunk);
  const leafs = leafColors || [COLORS.leaf, COLORS.leafLight];
  const leaf = leafs[Math.floor(rand() * leafs.length)];
  const blobs = [[0, 2.1, 0, 1.1], [0.55, 1.75, 0.2, 0.75], [-0.5, 1.8, -0.15, 0.8], [0.05, 2.75, 0.05, 0.7]];
  for (const [x, y, z, r] of blobs) {
    const b = new THREE.Mesh(ico(1, 1), toon(leaf, { flat: true }));
    b.position.set(x, y, z);
    b.scale.setScalar(r);
    b.castShadow = true;
    g.add(b);
  }
  g.scale.setScalar(scale);
  g.rotation.y = rand() * Math.PI * 2;
  return g;
}

export function makeCloud(rand = Math.random, scale = 1) {
  const g = new THREE.Group();
  const n = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(sph(1), toon(COLORS.cloud));
    const t = i / (n - 1) - 0.5;
    b.position.set(t * 2.6, Math.sin((i / (n - 1)) * Math.PI) * 0.5, (rand() - 0.5) * 0.4);
    b.scale.setScalar(0.7 + Math.sin((i / (n - 1)) * Math.PI) * 0.5);
    g.add(b);
  }
  g.scale.set(scale, scale * 0.8, scale);
  return g;
}

export function makeRock(rand = Math.random, scale = 1) {
  const m = new THREE.Mesh(ico(1, 0), toon(rand() < 0.5 ? COLORS.rock : COLORS.rockDark, { flat: true }));
  m.scale.set(scale * (0.9 + rand() * 0.4), scale * (0.6 + rand() * 0.3), scale * (0.9 + rand() * 0.4));
  m.rotation.set(rand(), rand() * 6, rand());
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

