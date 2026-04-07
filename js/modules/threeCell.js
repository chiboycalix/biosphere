// ============================================================
// threeCell.js — 3D Cell Viewer powered by Three.js r183
// ============================================================

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { organellesData, categoryMeta } from '../data/organellesData.js';
import { openModal } from './modalController.js';

// ─────────────── Module state ───────────────
let renderer, scene, camera, controls;
let rafId = null;
let isActive = false;
let clock;

const clickables = [];   // meshes that respond to click
const allOrganelles = []; // { mesh, id, name, color }

let hovered = null;
let selected = null;
let highlightLight;

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2(-9999, -9999);

// Category colours (hex numbers)
const CAT_COLORS = {
  control:    0xef4444,
  processing: 0x3b82f6,
  energy:     0xf59e0b,
  transport:  0x8b5cf6,
  structural: 0x10b981,
  fluid:      0x06b6d4
};

// ─────────────── Public API ───────────────
export function initThreeCell() {
  const container = document.getElementById('three-canvas-container');
  if (!container || renderer) return; // prevent double-init
  isActive = true;
  clock = new THREE.Clock();

  setupRenderer(container);
  setupScene();
  setupCamera(container);
  setupLights();
  buildCell();
  buildOrganellePanel();
  setupEvents(container);
  animate();
}

export function pauseThreeCell() {
  isActive = false;
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
}

export function resumeThreeCell() {
  if (!renderer) return;
  isActive = true;
  if (!rafId) animate();
}

// ─────────────── Renderer ───────────────
function setupRenderer(container) {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x060d17, 1);
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  new ResizeObserver(() => {
    if (!renderer) return;
    renderer.setSize(container.clientWidth, container.clientHeight);
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
  }).observe(container);
}

// ─────────────── Scene ───────────────
function setupScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x060d17);
  scene.fog = new THREE.FogExp2(0x060d17, 0.012);
}

// ─────────────── Camera ───────────────
function setupCamera(container) {
  camera = new THREE.PerspectiveCamera(
    55,
    container.clientWidth / container.clientHeight,
    0.1, 120
  );
  camera.position.set(0, 4, 18);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.4;
  controls.minDistance = 5;
  controls.maxDistance = 28;
  controls.target.set(0, 0, 0);
  controls.update();
}

// ─────────────── Lights ───────────────
function setupLights() {
  scene.add(new THREE.AmbientLight(0x112244, 1.4));

  const fill = new THREE.PointLight(0x4ade80, 2.2, 35);
  fill.position.set(6, 5, 7);
  scene.add(fill);

  const rim = new THREE.PointLight(0x22d3ee, 1.4, 28);
  rim.position.set(-6, -3, 6);
  scene.add(rim);

  const base = new THREE.PointLight(0xfbbf24, 0.9, 20);
  base.position.set(1, -6, -4);
  scene.add(base);

  const dir = new THREE.DirectionalLight(0xffffff, 0.25);
  dir.position.set(10, 10, 10);
  scene.add(dir);

  // Dedicated highlight light for selected organelle
  highlightLight = new THREE.PointLight(0xffffff, 0, 10);
  scene.add(highlightLight);
}

// ─────────────── CELL BUILDING ───────────────
function buildCell() {

  // ── Cell Membrane (outer shell) ──
  const memGeo = new THREE.SphereGeometry(9, 96, 48);
  const memMat = new THREE.MeshPhysicalMaterial({
    color: 0x10b981, transparent: true, opacity: 0.06,
    side: THREE.DoubleSide, roughness: 0.3, metalness: 0
  });
  const membrane = new THREE.Mesh(memGeo, memMat);
  scene.add(membrane);
  addClickable(membrane, 16, 'Cell Membrane', 0x10b981);

  // Wireframe overlay
  const wfGeo = new THREE.SphereGeometry(9.05, 32, 16);
  const wfMat = new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true, transparent: true, opacity: 0.07 });
  scene.add(new THREE.Mesh(wfGeo, wfMat));

  // ── Nucleus ──
  const nucGeo = new THREE.SphereGeometry(2.2, 64, 32);
  const nucMat = new THREE.MeshPhysicalMaterial({
    color: 0xef4444, emissive: 0x5c0a0a, emissiveIntensity: 0.6,
    transparent: true, opacity: 0.75, roughness: 0.35,
  });
  const nucleus = new THREE.Mesh(nucGeo, nucMat);
  nucleus.position.set(0, 0, 0);
  scene.add(nucleus);
  addClickable(nucleus, 1, 'Nucleus', 0xef4444);
  animOrganelle(nucleus, { pulse: true, speed: 0.5 });

  // Nuclear envelope glow ring
  const neGeo = new THREE.SphereGeometry(2.35, 32, 16);
  const neMat = new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true, transparent: true, opacity: 0.15 });
  scene.add(new THREE.Mesh(neGeo, neMat));

  // Nuclear pore dots
  for (let i = 0; i < 14; i++) {
    const phi   = Math.acos(-1 + (2 * i) / 14);
    const theta = Math.sqrt(14 * Math.PI) * phi;
    const x = 2.38 * Math.cos(theta) * Math.sin(phi);
    const y = 2.38 * Math.sin(theta) * Math.sin(phi);
    const z = 2.38 * Math.cos(phi);
    const poreGeo = new THREE.SphereGeometry(0.1, 6, 6);
    const poreMat = new THREE.MeshBasicMaterial({ color: 0xfca5a5 });
    const pore = new THREE.Mesh(poreGeo, poreMat);
    pore.position.set(x, y, z);
    scene.add(pore);
    pore.userData.organelleId = 3;
  }

  // ── Nucleolus ──
  const nlGeo = new THREE.SphereGeometry(0.68, 24, 16);
  const nlMat = new THREE.MeshPhysicalMaterial({
    color: 0xb91c1c, emissive: 0x450a0a, emissiveIntensity: 0.8,
    roughness: 0.3,
  });
  const nucleolus = new THREE.Mesh(nlGeo, nlMat);
  nucleolus.position.set(0.35, 0.2, 0.3);
  scene.add(nucleolus);
  addClickable(nucleolus, 2, 'Nucleolus', 0xb91c1c);

  // ── Mitochondria (3) ──
  const mitoPositions = [
    { pos: [3.2, 1.8, 2.2],   rot: [0.3, 0.5, 0.1]  },
    { pos: [-3.8, -1.0, 1.5], rot: [-0.2, 0.8, 0.3]  },
    { pos: [2.0, -2.8, -2.4], rot: [0.7, 0.2, -0.4]  },
  ];
  mitoPositions.forEach((m, i) => {
    const mGeo = new THREE.CapsuleGeometry(0.38, 1.3, 6, 16);
    const mMat = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b, emissive: 0x78350f, emissiveIntensity: 0.5,
      roughness: 0.4
    });
    const mito = new THREE.Mesh(mGeo, mMat);
    mito.position.set(...m.pos);
    mito.rotation.set(...m.rot);
    scene.add(mito);
    addClickable(mito, 9, `Mitochondrion ${i + 1}`, 0xf59e0b);
    animOrganelle(mito, { pulse: true, speed: 0.7 + i * 0.15 });
  });

  // ── Golgi Apparatus ──
  const golgiGroup = new THREE.Group();
  golgiGroup.position.set(3.8, -0.3, -0.8);
  golgiGroup.rotation.set(0.2, 0.5, -0.2);
  const golgiColors = [0x60a5fa, 0x3b82f6, 0x2563eb, 0x1d4ed8, 0x1e40af];
  for (let i = 0; i < 5; i++) {
    const r = 1.2 - i * 0.07;
    const tGeo = new THREE.TorusGeometry(r, 0.13, 8, 64);
    const tMat = new THREE.MeshPhysicalMaterial({
      color: golgiColors[i], emissive: 0x1e3a8a, emissiveIntensity: 0.4,
      roughness: 0.3
    });
    const torus = new THREE.Mesh(tGeo, tMat);
    torus.position.y = i * 0.32;
    golgiGroup.add(torus);
    addClickable(torus, 8, 'Golgi Apparatus', golgiColors[i]);
  }
  scene.add(golgiGroup);
  animOrganelle(golgiGroup, { rotate: true, axis: 'y', speed: 0.2 });

  // ── Rough ER (tube along spline) ──
  const rERCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.4, 0.4, 0.4),
    new THREE.Vector3(3.8, 0.8, 1.0),
    new THREE.Vector3(5.0, 0.2, 0.5),
    new THREE.Vector3(5.5, -0.6, -0.2),
    new THREE.Vector3(4.8, -1.2, -0.8),
    new THREE.Vector3(3.5, -0.9, 0.3),
  ]);
  const rERGeo = new THREE.TubeGeometry(rERCurve, 24, 0.13, 7, false);
  const rERMat = new THREE.MeshPhysicalMaterial({
    color: 0x60a5fa, emissive: 0x1e3a8a, emissiveIntensity: 0.3,
    roughness: 0.4
  });
  const rER = new THREE.Mesh(rERGeo, rERMat);
  scene.add(rER);
  addClickable(rER, 6, 'Rough ER', 0x60a5fa);

  // ── Smooth ER (another curve, lighter blue) ──
  const sERCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.2, 0.5, 0.6),
    new THREE.Vector3(-3.0, 1.2, 1.5),
    new THREE.Vector3(-4.0, 0.6, 0.8),
    new THREE.Vector3(-4.5, -0.4, 0.2),
    new THREE.Vector3(-3.8, -1.0, -0.5),
  ]);
  const sERGeo = new THREE.TubeGeometry(sERCurve, 20, 0.11, 7, false);
  const sERMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd, emissive: 0x1e3a8a, emissiveIntensity: 0.2,
    roughness: 0.5, transparent: true, opacity: 0.85
  });
  const sER = new THREE.Mesh(sERGeo, sERMat);
  scene.add(sER);
  addClickable(sER, 7, 'Smooth ER', 0x93c5fd);

  // ── Ribosomes (InstancedMesh for performance) ──
  const rbGeo = new THREE.SphereGeometry(0.09, 4, 4);
  const rbMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6, emissive: 0x1e3a8a, emissiveIntensity: 0.6
  });
  const rbCount = 280;
  const ribosomeMesh = new THREE.InstancedMesh(rbGeo, rbMat, rbCount);
  ribosomeMesh.userData.organelleId = 5;
  ribosomeMesh.userData.name = 'Ribosome';
  const dummy = new THREE.Object3D();
  for (let i = 0; i < rbCount; i++) {
    const r = 2.5 + Math.random() * 5.5;
    const phi   = Math.acos(-1 + Math.random() * 2);
    const theta = Math.random() * 2 * Math.PI;
    dummy.position.set(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta) * 0.85,
      r * Math.cos(phi)
    );
    dummy.updateMatrix();
    ribosomeMesh.setMatrixAt(i, dummy.matrix);
  }
  scene.add(ribosomeMesh);
  clickables.push(ribosomeMesh);
  allOrganelles.push({ mesh: ribosomeMesh, id: 5, name: 'Ribosome', color: 0x3b82f6 });

  // ── Lysosomes (3) ──
  const lysoPositions = [[1.2, 3.2, 2.0], [-2.2, 2.8, 2.8], [0.5, 2.2, -3.0]];
  lysoPositions.forEach((p, i) => {
    const lGeo = new THREE.SphereGeometry(0.38, 14, 10);
    const lMat = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6, emissive: 0x4c1d95, emissiveIntensity: 0.6,
      roughness: 0.3
    });
    const lyso = new THREE.Mesh(lGeo, lMat);
    lyso.position.set(...p);
    scene.add(lyso);
    addClickable(lyso, 12, `Lysosome ${i + 1}`, 0x8b5cf6);
    animOrganelle(lyso, { pulse: true, speed: 0.6 + i * 0.2, offset: i });
  });

  // ── Vacuole ──
  const vacGeo = new THREE.SphereGeometry(0.75, 20, 14);
  const vacMat = new THREE.MeshPhysicalMaterial({
    color: 0x7c3aed, emissive: 0x4c1d95, emissiveIntensity: 0.3,
    transparent: true, opacity: 0.6, roughness: 0.5
  });
  const vacuole = new THREE.Mesh(vacGeo, vacMat);
  vacuole.position.set(-2.2, -3.2, 1.8);
  scene.add(vacuole);
  addClickable(vacuole, 13, 'Vacuole', 0x7c3aed);

  // ── Peroxisomes (2) ──
  const pxPositions = [[2.8, 3.4, -1.2], [-3.2, -2.3, -2.8]];
  pxPositions.forEach((p, i) => {
    const pGeo = new THREE.SphereGeometry(0.32, 12, 8);
    const pMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24, emissive: 0x78350f, emissiveIntensity: 0.5
    });
    const px = new THREE.Mesh(pGeo, pMat);
    px.position.set(...p);
    scene.add(px);
    addClickable(px, 11, `Peroxisome ${i + 1}`, 0xfbbf24);
  });

  // ── Vesicles (small transport) ──
  const vesPositions = [[4.5, 1.0, -2.2], [3.2, -2.0, 2.5], [-1.5, 3.8, -1.5], [5.0, -1.5, 1.0]];
  vesPositions.forEach((p, i) => {
    const vGeo = new THREE.SphereGeometry(0.22 + i * 0.04, 10, 8);
    const vMat = new THREE.MeshPhysicalMaterial({
      color: 0xa78bfa, emissive: 0x4c1d95, emissiveIntensity: 0.4,
      transparent: true, opacity: 0.75, wireframe: false
    });
    const ves = new THREE.Mesh(vGeo, vMat);
    ves.position.set(...p);
    scene.add(ves);
    addClickable(ves, 14, `Vesicle ${i + 1}`, 0xa78bfa);
  });

  // ── Centrioles (pair) ──
  const centriolesGroup = new THREE.Group();
  centriolesGroup.position.set(-2.2, 2.2, 1.2);
  for (let i = 0; i < 2; i++) {
    const cGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.55, 9);
    const cMat = new THREE.MeshPhysicalMaterial({
      color: 0x34d399, emissive: 0x064e3b, emissiveIntensity: 0.6
    });
    const centriole = new THREE.Mesh(cGeo, cMat);
    centriole.rotation.z = i === 0 ? 0 : Math.PI / 2;
    centriole.position.x = i * 0.25;
    centriolesGroup.add(centriole);
  }
  scene.add(centriolesGroup);
  addClickable(centriolesGroup, 18, 'Centrioles', 0x34d399);

  // ── Cytoskeleton (line network) ──
  const lines = [];
  const rng = () => (Math.random() - 0.5) * 16;
  for (let i = 0; i < 18; i++) {
    lines.push(new THREE.Vector3(rng(), rng() * 0.8, rng()));
    lines.push(new THREE.Vector3(rng(), rng() * 0.8, rng()));
  }
  const csGeo = new THREE.BufferGeometry().setFromPoints(lines);
  const csMat = new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.12 });
  const cytoskeleton = new THREE.LineSegments(csGeo, csMat);
  scene.add(cytoskeleton);

  // ── Endosomes (2) ──
  const enPositions = [[-1.8, -0.8, 3.8], [3.5, 2.8, -3.0]];
  enPositions.forEach((p, i) => {
    const eGeo = new THREE.SphereGeometry(0.28, 10, 8);
    const eMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4, emissive: 0x164e63, emissiveIntensity: 0.5
    });
    const en = new THREE.Mesh(eGeo, eMat);
    en.position.set(...p);
    scene.add(en);
    addClickable(en, 15, `Endosome ${i + 1}`, 0x06b6d4);
  });

  // ── Particle field (cytoplasm ambience) ──
  const partGeo = new THREE.BufferGeometry();
  const partPositions = [];
  for (let i = 0; i < 800; i++) {
    const r = 3 + Math.random() * 5.5;
    const phi   = Math.acos(-1 + Math.random() * 2);
    const theta = Math.random() * 2 * Math.PI;
    partPositions.push(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
  }
  partGeo.setAttribute('position', new THREE.Float32BufferAttribute(partPositions, 3));
  const partMat = new THREE.PointsMaterial({
    color: 0x22d3ee, size: 0.06, transparent: true, opacity: 0.25
  });
  scene.add(new THREE.Points(partGeo, partMat));
}

// ─────────────── Animation helpers ───────────────
const animatedOrganelles = [];

function animOrganelle(mesh, opts = {}) {
  animatedOrganelles.push({ mesh, ...opts, t: Math.random() * 6.28 });
}

function addClickable(mesh, organelleId, name, color) {
  mesh.userData.organelleId = organelleId;
  mesh.userData.name = name;
  mesh.userData.color = color;
  clickables.push(mesh);
  if (!allOrganelles.find(o => o.id === organelleId)) {
    allOrganelles.push({ mesh, id: organelleId, name, color });
  }
}

// ─────────────── Side panel ───────────────
function buildOrganellePanel() {
  const container = document.getElementById('three-organelle-list');
  if (!container) return;

  const unique = allOrganelles.filter((o, i, arr) => arr.findIndex(x => x.id === o.id) === i);
  unique.sort((a, b) => a.id - b.id);

  unique.forEach(org => {
    const orgData = organellesData.find(o => o.id === org.id);
    const catColor = orgData ? `var(--cat-${orgData.category})` : '#4ade80';
    const btn = document.createElement('button');
    btn.className = 'three-org-btn';
    btn.setAttribute('data-org-id', org.id);
    btn.innerHTML = `
      <span class="three-org-dot" style="background:${catColor}"></span>
      <span class="three-org-symbol">${orgData ? orgData.symbol : '?'}</span>
      <span>${orgData ? orgData.name : org.name}</span>
    `;
    btn.addEventListener('click', () => focusOrganelle(org.id));
    container.appendChild(btn);
  });
}

function focusOrganelle(id) {
  const entry = allOrganelles.find(o => o.id === id);
  if (!entry) return;

  selected = entry;

  // Update button states
  document.querySelectorAll('.three-org-btn').forEach(b => {
    b.classList.toggle('active', parseInt(b.getAttribute('data-org-id')) === id);
  });

  // Move highlight light
  const pos = new THREE.Vector3();
  if (entry.mesh.isInstancedMesh) {
    entry.mesh.getWorldPosition(pos);
  } else if (entry.mesh.isGroup) {
    entry.mesh.getWorldPosition(pos);
  } else {
    entry.mesh.getWorldPosition(pos);
  }
  highlightLight.position.copy(pos);
  highlightLight.color.set(entry.color);
  highlightLight.intensity = 3;
  highlightLight.distance = 8;

  // Animate camera target toward organelle
  const targetPos = pos.clone();
  animateCameraTarget(targetPos);

  // Show info bar
  updateInfoBar(id);
}

function animateCameraTarget(target) {
  const start = controls.target.clone();
  const startTime = Date.now();
  const duration = 800;

  function step() {
    const t = Math.min((Date.now() - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    controls.target.lerpVectors(start, target, ease);
    controls.update();
    if (t < 1) requestAnimationFrame(step);
  }
  step();
}

function updateInfoBar(id) {
  const bar = document.getElementById('three-info-bar');
  if (!bar) return;

  const org = organellesData.find(o => o.id === id);
  if (!org) return;

  const catData = categoryMeta[org.category];
  bar.innerHTML = `
    <div class="three-info-name">${org.name}</div>
    <div class="three-info-cat" style="color:${catData.color}">${catData.label}</div>
    <div class="three-info-desc">${org.description.slice(0, 120)}…</div>
    <button class="three-info-open-btn" id="three-open-modal-btn">Open Full Details →</button>
  `;

  document.getElementById('three-open-modal-btn').addEventListener('click', () => {
    openModal(org);
  });
}

// ─────────────── Events ───────────────
function setupEvents(container) {
  const labelEl = document.getElementById('three-label');

  container.addEventListener('mousemove', e => {
    const rect = container.getBoundingClientRect();
    mouse.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1;
    mouse.y = -((e.clientY - rect.top)  / rect.height) * 2 + 1;

    // Update label position (screen coords)
    if (labelEl) {
      labelEl.style.left = (e.clientX - rect.left) + 'px';
      labelEl.style.top  = (e.clientY - rect.top)  + 'px';
    }
  });

  container.addEventListener('mouseleave', () => {
    mouse.set(-9999, -9999);
    hovered = null;
    if (labelEl) labelEl.style.display = 'none';
  });

  container.addEventListener('click', () => {
    if (!hovered) return;
    const id = hovered.userData.organelleId;
    if (id) {
      focusOrganelle(id);
      const org = organellesData.find(o => o.id === id);
      if (org) openModal(org);
    }
  });

  // Auto-rotate toggle
  const rotBtn = document.getElementById('three-autorotate-btn');
  if (rotBtn) {
    rotBtn.classList.add('on');
    rotBtn.addEventListener('click', () => {
      controls.autoRotate = !controls.autoRotate;
      rotBtn.classList.toggle('on', controls.autoRotate);
      rotBtn.innerHTML = controls.autoRotate ? '⟳ Auto-Rotate ON' : '⟳ Auto-Rotate OFF';
    });
  }

  // Reset camera
  const rstBtn = document.getElementById('three-reset-btn');
  if (rstBtn) {
    rstBtn.addEventListener('click', () => {
      animateCameraTarget(new THREE.Vector3(0, 0, 0));
      highlightLight.intensity = 0;
      selected = null;
      document.querySelectorAll('.three-org-btn').forEach(b => b.classList.remove('active'));
      const bar = document.getElementById('three-info-bar');
      if (bar) bar.innerHTML = '<p style="font-size:12px;color:var(--text-muted);text-align:center;padding-top:6px">Click an organelle to inspect it</p>';
    });
  }
}

// ─────────────── Raycasting ───────────────
function updateRaycaster() {
  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(clickables, false);

  const labelEl = document.getElementById('three-label');

  if (hits.length) {
    const h = hits[0].object;
    if (h !== hovered) {
      hovered = h;
      const id = h.userData?.organelleId;
      const org = id ? organellesData.find(o => o.id === id) : null;
      if (org && labelEl) {
        labelEl.textContent = org.name;
        labelEl.style.display = 'block';
      }
      document.getElementById('three-canvas-container').style.cursor = 'pointer';
    }
  } else {
    if (hovered) {
      hovered = null;
      if (labelEl) labelEl.style.display = 'none';
      document.getElementById('three-canvas-container').style.cursor = 'grab';
    }
  }
}

// ─────────────── Animation Loop ───────────────
function animate() {
  if (!isActive) return;
  rafId = requestAnimationFrame(animate);

  const t = clock.getElapsedTime();

  // Animate organelles
  animatedOrganelles.forEach(a => {
    if (a.pulse) {
      const s = 1 + 0.04 * Math.sin(t * a.speed + (a.offset || 0));
      a.mesh.scale.setScalar(s);
    }
    if (a.rotate) {
      a.mesh.rotation[a.axis || 'y'] += 0.003 * (a.speed || 1);
    }
  });

  // Slowly fade highlight if no selection
  if (!selected && highlightLight.intensity > 0) {
    highlightLight.intensity = Math.max(0, highlightLight.intensity - 0.05);
  }

  updateRaycaster();
  controls.update();
  renderer.render(scene, camera);
}
