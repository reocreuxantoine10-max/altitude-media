import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { showcaseVideos } from "@/data/showcaseVideos";

// shortcut: above these counts extra units are priced but not drawn, raise if packs get bigger.
const MAX_VIDEOS = 8;
const MAX_PHOTOS = 10;
const PHOTO_SOURCES = ["coulisses-tournage-interieur", "equipement-video", "tournage-sport", "montage-video"].map((name) => `/images/${name}.jpg`);
const ELECTRIC = new THREE.Color("#2E5BFF");
const WHITE = new THREE.Color("#ffffff");
const BLACK = new THREE.Color("#0a0a0a");
const FOV = 30;

// Critically damped by default: retargets mid-flight from its live value and velocity.
class Spring {
  constructor(value, response = 0.5, damping = 1) {
    Object.assign(this, { value, target: value, velocity: 0, omega: (2 * Math.PI) / response, damping });
  }
  step(dt) {
    this.velocity += (this.omega ** 2 * (this.target - this.value) - 2 * this.damping * this.omega * this.velocity) * dt;
    this.value += this.velocity * dt;
  }
}

function roundedRect(width, height, radius) {
  const x = width / 2, y = height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y).quadraticCurveTo(x, -y, x, -y + radius);
  shape.lineTo(x, y - radius).quadraticCurveTo(x, y, x - radius, y);
  shape.lineTo(-x + radius, y).quadraticCurveTo(-x, y, -x, y - radius);
  shape.lineTo(-x, -y + radius).quadraticCurveTo(-x, -y, -x + radius, -y);
  return shape;
}

function faceGeometry(width, height, radius) {
  const geometry = new THREE.ShapeGeometry(roundedRect(width, height, radius), 8);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / width + 0.5, position.getY(i) / height + 0.5);
  return geometry;
}

function slabGeometry(width, height, radius, depth) {
  const geometry = new THREE.ExtrudeGeometry(roundedRect(width, height, radius), { depth, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 4, curveSegments: 10 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function logoGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 1);
  shape.lineTo(0.95, -0.67).lineTo(0.7, -0.5).lineTo(0.95, -1.02);
  shape.quadraticCurveTo(0, -0.38, -0.95, -1.02);
  shape.lineTo(-0.7, -0.5).lineTo(-0.95, -0.67).lineTo(0, 1);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 24 });
  geometry.translate(0, 0, -0.12);
  return geometry;
}

function shadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(10,18,50,.30)");
  gradient.addColorStop(1, "rgba(10,18,50,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function createPricingScene(canvas, { reducedMotion }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  pmrem.dispose();
  scene.environment = environment.texture;
  const key = new THREE.DirectionalLight("#ffffff", 1.6);
  key.position.set(3, 5, 4);
  scene.add(key);

  const loader = new THREE.TextureLoader();
  const loadCover = (url, faceAspect) => loader.load(url, (texture) => {
    const imageAspect = texture.image.width / texture.image.height;
    if (imageAspect > faceAspect) texture.repeat.set(faceAspect / imageAspect, 1);
    else texture.repeat.set(1, imageAspect / faceAspect);
    texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  });

  const stage = new THREE.Group();
  stage.rotation.x = 0.1;
  scene.add(stage);

  const logoMaterial = new THREE.MeshPhysicalMaterial({ color: BLACK, roughness: 0.22, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.12 });
  const logo = new THREE.Mesh(logoGeometry(), logoMaterial);
  logo.scale.setScalar(0.72);
  stage.add(logo);

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 5.4), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, toneMapped: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.25;
  stage.add(shadow);

  const buildRing = ({ count, width, height, radius, sources, material }) => {
    const group = new THREE.Group();
    stage.add(group);
    const slab = slabGeometry(width, height, radius, 0.05);
    const face = faceGeometry(width - 0.03, height - 0.03, radius);
    const faces = sources.map((url) => new THREE.MeshBasicMaterial({ map: loadCover(url, width / height), toneMapped: false }));
    const items = Array.from({ length: count }, (_, index) => {
      const item = new THREE.Group();
      const front = new THREE.Mesh(face, faces[index % faces.length]);
      const back = front.clone();
      front.position.z = 0.046;
      back.position.z = -0.046;
      back.rotation.y = Math.PI;
      item.add(new THREE.Mesh(slab, material), front, back);
      group.add(item);
      return { item, front, back, scale: new Spring(0, 0.55, 0.8), angle: new Spring((index / count) * Math.PI * 2, 0.6) };
    });
    return { group, items };
  };

  const videoMaterial = new THREE.MeshPhysicalMaterial({ color: WHITE, roughness: 0.35, clearcoat: 0.6, iridescenceIOR: 1.6 });
  const photoMaterial = videoMaterial.clone();
  const videos = buildRing({ count: MAX_VIDEOS, width: 0.95, height: 1.69, radius: 0.12, sources: showcaseVideos.map((video) => video.poster), material: videoMaterial });
  const photos = buildRing({ count: MAX_PHOTOS, width: 0.6, height: 0.6, radius: 0.07, sources: PHOTO_SOURCES, material: photoMaterial });

  const islandGeometry = faceGeometry(0.24, 0.07, 0.034);
  const islandMaterial = new THREE.MeshBasicMaterial({ color: BLACK, toneMapped: false });
  videos.items.forEach((entry) => {
    entry.islands = [1, -1].map((side) => {
      const island = new THREE.Mesh(islandGeometry, islandMaterial);
      island.position.set(0, 0.7, side * 0.05);
      if (side < 0) island.rotation.y = Math.PI;
      entry.item.add(island);
      return island;
    });
  });

  const orbits = [0, 1].map((index) => {
    const orbit = new THREE.Group();
    orbit.rotation.set(index ? -0.32 : 0.28, 0, index ? -0.16 : 0.14);
    const material = new THREE.MeshBasicMaterial({ color: ELECTRIC, transparent: true, opacity: 0.55, toneMapped: false });
    const line = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.008, 8, 120), material);
    line.rotation.x = Math.PI / 2;
    const beads = new THREE.Group();
    const bead = new THREE.SphereGeometry(0.055, 20, 20);
    const beadMaterial = new THREE.MeshPhysicalMaterial({ color: ELECTRIC, roughness: 0.2, clearcoat: 1 });
    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(bead, beadMaterial);
      mesh.position.set(Math.cos((i * Math.PI) / 2) * 2.45, 0, Math.sin((i * Math.PI) / 2) * 2.45);
      beads.add(mesh);
    }
    orbit.add(line, beads);
    stage.add(orbit);
    return { orbit, beads, scale: new Spring(0, 0.6) };
  });

  const videoRadius = new Spring(1.35, 0.6);
  const phone = new Spring(0, 0.45);
  const ai = new Spring(0, 0.6);
  const springs = [videoRadius, phone, ai, ...orbits.map((o) => o.scale), ...[...videos.items, ...photos.items].flatMap((entry) => [entry.scale, entry.angle])];

  const IDLE = reducedMotion ? 0 : 0.22;
  let rotation = 0.55;
  let spin = IDLE;
  let dragging = false;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let started = false;

  const setCount = (ring, count) => ring.items.forEach((entry, index) => {
    const active = index < count;
    entry.scale.target = active ? 1 : 0;
    if (active) entry.angle.target = (index / count) * Math.PI * 2;
  });

  const draw = () => {
    videoMaterial.color.lerpColors(WHITE, BLACK, THREE.MathUtils.clamp(phone.value, 0, 1));
    const glow = THREE.MathUtils.clamp(ai.value, 0, 1);
    [videoMaterial, photoMaterial].forEach((material) => {
      material.iridescence = glow;
      material.metalness = glow * 0.85;
      material.roughness = 0.35 - glow * 0.22;
    });
    logoMaterial.color.lerpColors(BLACK, ELECTRIC, glow);

    videos.group.rotation.y = rotation;
    photos.group.rotation.y = -rotation * 0.7;
    logo.rotation.y = rotation * 0.5;

    const place = (ring, radius, lift) => ring.items.forEach((entry, index) => {
      const scale = Math.max(entry.scale.value, 0);
      entry.item.visible = scale > 0.01;
      const reach = radius * Math.min(scale, 1);
      entry.item.scale.setScalar(Math.max(scale, 0.001));
      entry.item.position.set(Math.sin(entry.angle.value) * reach, lift(index), Math.cos(entry.angle.value) * reach);
      entry.item.rotation.y = entry.angle.value;
    });
    place(videos, videoRadius.value, (index) => Math.sin(clock * 0.9 + index * 1.7) * 0.05);
    place(photos, videoRadius.value + 0.8, (index) => (index % 2 ? -0.62 : 0.62) + Math.sin(clock * 0.8 + index) * 0.06);

    const bezel = 1 - phone.value * 0.07;
    videos.items.forEach(({ front, back, islands }) => {
      front.scale.set(bezel, 1 - phone.value * 0.04, 1);
      back.scale.copy(front.scale);
      islands.forEach((island) => { island.visible = phone.value > 0.02; island.scale.setScalar(Math.max(phone.value, 0.001)); });
    });
    orbits.forEach(({ orbit, beads, scale }, index) => {
      orbit.visible = scale.value > 0.01;
      orbit.scale.setScalar(Math.max(scale.value, 0.001));
      beads.rotation.y = (index ? -1 : 1) * rotation * 0.9;
    });
    renderer.render(scene, camera);
  };

  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    clock += reducedMotion ? 0 : dt;
    // Small fixed substeps keep the springs stable on slow phones.
    for (let i = 0; i < 6; i++) springs.forEach((spring) => spring.step(dt / 6));
    if (!dragging) {
      spin += (IDLE - spin) * (1 - Math.exp(-dt * 1.8));
      rotation += spin * dt;
    }
    draw();
  };

  return {
    update({ videos: videoCount, photos: photoCount, tier, iphone, aiContent }) {
      const shownVideos = Math.min(videoCount, MAX_VIDEOS);
      setCount(videos, shownVideos);
      setCount(photos, Math.min(photoCount, MAX_PHOTOS));
      videoRadius.target = Math.max(1.3, (shownVideos * 1.2) / (2 * Math.PI));
      phone.target = iphone ? 1 : 0;
      ai.target = aiContent ? 1 : 0;
      orbits[0].scale.target = tier === "none" ? 0 : 1;
      orbits[1].scale.target = tier === "premium" ? 1 : 0;
      if (reducedMotion) springs.forEach((spring) => { spring.value = spring.target; spring.velocity = 0; });
      else if (started) spin += 1.6;
      started = true;
      if (!frame) draw();
    },
    resize(width, height) {
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const tangent = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const distance = Math.max(1.42 / tangent, 2.62 / (tangent * camera.aspect)) + 1.6;
      camera.position.set(0, distance * 0.12, distance);
      camera.lookAt(0, -0.05, 0);
      camera.updateProjectionMatrix();
      if (!frame) draw();
    },
    setActive(active) {
      if (active && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!active && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    grab() { dragging = true; spin = 0; },
    drag(radians) { rotation += radians; },
    release(velocity) { dragging = false; spin = THREE.MathUtils.clamp(velocity, -9, 9); },
    dispose() {
      cancelAnimationFrame(frame);
      frame = 0;
      scene.traverse((object) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        object.material.map?.dispose();
        object.material.dispose();
      });
      environment.dispose();
      renderer.dispose();
    },
  };
}
