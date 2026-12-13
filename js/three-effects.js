/* ============================================================
   three-effects.js — Three.js ambient layers
   1) Hero: drifting particles + rotating wireframe centerpiece
   2) Contact: soft drifting gold dust
   (loaded as an ES module via the import map in index.html)
   ============================================================ */

import * as THREE from 'three';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

window.addEventListener('pointermove', (e) => {
  pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
}, { passive: true });

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

function makeRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  return renderer;
}

function makeParticles(count, radius, colorA, colorB, size) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c1 = new THREE.Color(colorA);
  const c2 = new THREE.Color(colorB);
  const mixed = new THREE.Color();

  for (let i = 0; i < count; i++) {
    // random point inside a sphere
    const r = radius * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    mixed.copy(c1).lerp(c2, Math.random());
    colors[i * 3]     = mixed.r;
    colors[i * 3 + 1] = mixed.g;
    colors[i * 3 + 2] = mixed.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(geometry, new THREE.PointsMaterial({
    size,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  }));
}

function fitRenderer(renderer, camera, canvas) {
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

/* ---------------------- HERO SCENE ---------------------- */
function initHero() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  let renderer;
  try { renderer = makeRenderer(canvas); } catch (e) { return; } // CSS gradient fallback

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 5.5;
  fitRenderer(renderer, camera, canvas);

  const particles = makeParticles(900, 4.4, 0xd9b382, 0xe7c9c2, 0.028);
  scene.add(particles);

  // Wireframe centerpiece, offset right so the headline stays readable
  const group = new THREE.Group();
  group.position.set(-5, 5, -5);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, 1),
    new THREE.MeshBasicMaterial({
      color: 0xd9b382, wireframe: true, transparent: true,
      opacity: 0.3, blending: THREE.AdditiveBlending
    })
  );
  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.06, 1),
    new THREE.MeshBasicMaterial({
      color: 0xe7c9c2, transparent: true, opacity: 0.05,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    })
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.85, 0.004, 8, 140),
    new THREE.MeshBasicMaterial({
      color: 0xd9b382, transparent: true, opacity: 0.25,
      blending: THREE.AdditiveBlending
    })
  );
  ring.rotation.x = Math.PI / 2.7;
  group.add(wire, inner, ring);
  scene.add(group);

  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 })
      .observe(canvas);
  }
  window.addEventListener('resize', () => fitRenderer(renderer, camera, canvas), { passive: true });

  if (reduceMotion) {
    renderer.render(scene, camera);
    return;
  }

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;

    const time = clock.getElapsedTime();
    particles.rotation.y = time * 0.014;
    particles.rotation.x = Math.sin(time * 0.07) * 0.06;

    group.rotation.y = time * 0.09;
    group.rotation.x = Math.sin(time * 0.22) * 0.12;

    pointer.x += (pointer.tx - pointer.x) * 0.035;
    pointer.y += (pointer.ty - pointer.y) * 0.035;
    group.rotation.z = pointer.x * 0.1;
    group.position.y = 0.05 + pointer.y * 0.16;
    camera.position.x = pointer.x * 0.22;
    camera.position.y = -pointer.y * 0.16;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  frame();
}

/* ---------------------- CONTACT SCENE ---------------------- */
function initContact() {
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;

  let renderer;
  try { renderer = makeRenderer(canvas); } catch (e) { return; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 5;
  fitRenderer(renderer, camera, canvas);

  const dust = makeParticles(320, 4.2, 0xd9b382, 0x8a7460, 0.03);
  scene.add(dust);

  let visible = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 })
      .observe(canvas);
  }
  window.addEventListener('resize', () => fitRenderer(renderer, camera, canvas), { passive: true });

  if (reduceMotion) {
    renderer.render(scene, camera);
    return;
  }

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const time = clock.getElapsedTime();
    dust.rotation.y = time * 0.01;
    dust.position.y = Math.sin(time * 0.18) * 0.18;
    renderer.render(scene, camera);
  }
  frame();
}

if (hasWebGL()) {
  initHero();
  initContact();
}
