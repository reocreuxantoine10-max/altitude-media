import * as THREE from "three";
import { showcaseVideos } from "@/data/showcaseVideos";

// shortcut: above these counts extra units are priced but not drawn, raise if packs get bigger.
const MAX_VIDEOS = 10;
const PHOTO_SOURCES = ["coulisses-tournage-interieur", "equipement-video", "tournage-sport", "montage-video"].map((name) => `/images/${name}.jpg`);
// Prints put down by hand on the table: x, z, angle. Order is the order they land in.
const PRINTS = [
  [0.2, 1.0, -0.16], [0.86, 0.72, 0.21], [-0.42, 1.32, 0.09], [0.68, 1.38, -0.3], [1.18, 1.14, -0.07],
  [-0.92, 1.0, -0.24], [0.14, 1.62, 0.33], [1.3, 0.56, 0.4], [-0.72, 1.6, -0.06], [0.98, 1.66, 0.15],
];
const WIDTH = 1.08;
const HEIGHT = 1.92;
const FOV = 26;
// Seconds between two publications: the queue moves forward when Altitude runs the accounts.
const PUBLISH_EVERY = { none: 0, classic: 6, premium: 3 };

// Critically damped: retargets mid-flight from its live value and velocity.
class Spring {
  constructor(value, response = 0.5) {
    Object.assign(this, { value, target: value, velocity: 0, omega: (2 * Math.PI) / response });
  }
  step(dt) {
    this.velocity += (this.omega ** 2 * (this.target - this.value) - 2 * this.omega * this.velocity) * dt;
    this.value += this.velocity * dt;
  }
}

const vertexShader = `
varying vec2 vUv;
varying float vDepth;
void main() {
  vUv = uv;
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  vDepth = -view.z;
  gl_Position = projectionMatrix * view;
}`;

const fragmentShader = `
uniform sampler2D map;
uniform vec2 size, fogRange;
uniform float bezel, dots, opacity;
varying vec2 vUv;
varying float vDepth;
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float cover(float d) { return 1.0 - smoothstep(-fwidth(d), fwidth(d), d); }
void main() {
  vec2 p = (vUv - 0.5) * size;
  float frame = cover(box(p, size * 0.5, mix(0.035, 0.15, bezel)));
  vec2 screen = size - 0.09 * bezel;
  float glass = cover(box(p, screen * 0.5, mix(0.035, 0.11, bezel)));
  float island = cover(box(p - vec2(0.0, size.y * 0.5 - 0.14), vec2(0.15, 0.04), 0.04)) * bezel;
  vec2 uv = p / screen + 0.5;
  // Generated picture: the shot breaks into a dot matrix, from left to right.
  vec2 cells = vec2(30.0, 30.0 * size.y / size.x);
  vec2 cell = (floor(uv * cells) + 0.5) / cells;
  vec3 shot = texture2D(map, uv).rgb;
  vec3 coarse = texture2D(map, cell).rgb;
  float reach = 0.16 + 0.42 * sqrt(dot(coarse, vec3(0.3, 0.59, 0.11)));
  float d = length(fract(uv * cells) - 0.5) - reach;
  vec3 matrix = coarse * 1.25 * cover(d);
  shot = mix(shot, matrix, smoothstep(0.0, 0.12, dots * 1.12 - uv.x));
  vec3 color = mix(vec3(0.012), shot, glass * (1.0 - island));
  // Thin lit edge, as on the side of a real device.
  color += 0.16 * bezel * (1.0 - cover(box(p, size * 0.5 - 0.012, 0.14)));
  color *= 1.0 - smoothstep(fogRange.x, fogRange.y, vDepth) * 0.94;
  gl_FragColor = vec4(color, frame * opacity);
  #include <colorspace_fragment>
}`;

export function createPricingScene(canvas, { reducedMotion }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor("#000000");
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#000000", 8, 15);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);

  // One lamp above the table; everything it does not reach stays black.
  const lamp = new THREE.SpotLight("#fff4e6", 260, 0, 0.44, 1, 2);
  lamp.position.set(-1.4, 6, 4.4);
  lamp.target.position.set(0.3, 0, 0.8);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(1024, 1024);
  lamp.shadow.radius = 5;
  lamp.shadow.bias = -0.0005;
  lamp.shadow.camera.near = 2;
  lamp.shadow.camera.far = 12;
  scene.add(lamp, lamp.target);

  const table = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: "#0d0d0f", roughness: 0.62 }));
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const loader = new THREE.TextureLoader();
  const load = (url) => loader.load(url, (texture) => {
    texture.anisotropy = anisotropy;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    if (!frame) draw();
  });

  const reels = showcaseVideos.map(({ src, poster }) => {
    const video = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "none" });
    const live = new THREE.VideoTexture(video);
    live.colorSpace = THREE.SRGBColorSpace;
    const still = load(poster);
    return { src, video, live, still, map: still };
  });

  const fogRange = new THREE.Vector2();
  const phone = new Spring(0, 0.5);
  const dots = new Spring(0, 1);
  const amount = new Spring(0, 0.7);
  const position = new Spring(0, 0.55);
  const size = new THREE.Vector2(WIDTH, HEIGHT);
  const plate = new THREE.PlaneGeometry(WIDTH, HEIGHT);
  const queue = Array.from({ length: MAX_VIDEOS + 1 }, (_, index) => {
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true,
      uniforms: { map: { value: null }, size: { value: size }, fogRange: { value: fogRange }, bezel: { value: 0 }, dots: { value: 0 }, opacity: { value: 0 } },
    });
    const mesh = new THREE.Mesh(plate, material);
    // Far plates are drawn first so the transparent edges blend correctly.
    mesh.renderOrder = MAX_VIDEOS + 1 - index;
    scene.add(mesh);
    return mesh;
  });

  const paper = new THREE.BoxGeometry(0.66, 0.012, 0.86);
  const picture = new THREE.PlaneGeometry(0.58, 0.72);
  picture.rotateX(-Math.PI / 2);
  const paperMaterial = new THREE.MeshStandardMaterial({ color: "#f1efea", roughness: 0.9 });
  const pictures = PHOTO_SOURCES.map((url) => {
    const map = load(url);
    // 9:16 file on a 4:5 print: crop top and bottom.
    map.repeat.set(1, (878 / 1560) * (0.72 / 0.58));
    map.offset.set(0, (1 - map.repeat.y) / 2);
    return new THREE.MeshStandardMaterial({ map, roughness: 0.75 });
  });
  const prints = PRINTS.map(([x, z, angle], index) => {
    const group = new THREE.Group();
    const sheet = new THREE.Mesh(paper, paperMaterial);
    const image = new THREE.Mesh(picture, pictures[index % pictures.length]);
    sheet.castShadow = sheet.receiveShadow = image.receiveShadow = true;
    image.position.set(0, 0.0075, -0.03);
    group.add(sheet, image);
    scene.add(group);
    return { group, x, z, angle, rest: 0.008 + index * 0.013, away: new Spring(1, 0.6) };
  });

  const springs = [phone, dots, amount, position, ...prints.map((print) => print.away)];
  let frame = 0;
  let last = 0;
  let dragging = false;
  let publishEvery = 0;
  let sincePublish = 0;
  let playing = null;
  let started = false;

  const playFront = () => {
    // The still stays until the video has really delivered a picture, otherwise the plate goes black.
    if (playing && playing.map !== playing.live) {
      playing.live.update();
      if (playing.live.version > 0) playing.map = playing.live;
    }
    const front = frame && !reducedMotion ? reels[THREE.MathUtils.euclideanModulo(Math.round(position.value), reels.length)] : null;
    if (front === playing) return;
    playing?.video.pause();
    playing = front;
    if (!front) return;
    if (!front.video.src) front.video.src = `${front.src}#t=3`; // same moment as the still
    front.video.play().catch(() => {});
  };

  function draw() {
    const base = Math.floor(position.value);
    const shift = position.value - base;
    // A short queue stands near the middle, a long one starts further left.
    const start = -0.12 - Math.min(amount.value, 6) * 0.13;
    queue.forEach((mesh, index) => {
      const depth = index - shift;
      const { uniforms } = mesh.material;
      const opacity = Math.min(1 + depth * 1.6, amount.value - depth, 1);
      mesh.visible = opacity > 0.01;
      if (!mesh.visible) return;
      // The front plate leaves toward the viewer, the others move up one place.
      const leaving = Math.min(depth, 0);
      mesh.castShadow = opacity > 0.6;
      mesh.position.set(start + depth * 0.52 + leaving * 0.5, HEIGHT / 2 + 0.005, 0.2 - depth * 0.8);
      mesh.rotation.y = 0.24;
      uniforms.map.value = reels[THREE.MathUtils.euclideanModulo(base + index, reels.length)].map;
      uniforms.opacity.value = opacity;
      uniforms.bezel.value = THREE.MathUtils.clamp(phone.value, 0, 1);
      uniforms.dots.value = THREE.MathUtils.clamp(dots.value, 0, 1);
    });
    prints.forEach(({ group, x, z, angle, rest, away }) => {
      const lift = Math.max(away.value, 0);
      group.visible = lift < 0.98;
      group.position.set(x + lift * 1.1, rest + lift * 1.5, z + lift * 2.2);
      group.rotation.set(lift * 0.5, angle + lift * 0.7, 0);
    });
    renderer.render(scene, camera);
  }

  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (publishEvery && !dragging && !reducedMotion) {
      sincePublish += dt;
      if (sincePublish > publishEvery) { sincePublish = 0; position.target += 1; }
    }
    // Small fixed substeps keep the springs stable on slow phones.
    for (let i = 0; i < 6; i++) springs.forEach((spring) => { if (!(dragging && spring === position)) spring.step(dt / 6); });
    playFront();
    draw();
  };

  return {
    update({ videos, photos, tier, iphone, aiContent }) {
      amount.target = Math.min(videos, MAX_VIDEOS);
      prints.forEach((print, index) => { print.away.target = index < photos ? 0 : 1; });
      phone.target = iphone ? 1 : 0;
      dots.target = aiContent ? 1 : 0;
      publishEvery = PUBLISH_EVERY[tier];
      if (reducedMotion || !started) springs.forEach((spring) => { spring.value = spring.target; spring.velocity = 0; });
      started = true;
      if (!frame) draw();
    },
    resize(width, height) {
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const tangent = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const distance = Math.max(1.32 / tangent, 1.66 / (tangent * camera.aspect));
      camera.position.set(0.1, 0.9 + distance * 0.2, 0.6 + distance);
      camera.lookAt(0.16, 0.92, 0.6);
      camera.updateProjectionMatrix();
      fogRange.set(distance + 0.4, distance + 6.5);
      scene.fog.near = distance + 1.5;
      scene.fog.far = distance + 7;
      if (!frame) draw();
    },
    setActive(active) {
      if (active && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!active && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        playFront();
      }
    },
    grab() { dragging = true; position.velocity = 0; },
    drag(places) { position.value += places; },
    // The throw decides where it lands (Apple's projection), then the spring takes over at the finger's speed.
    release(velocity) {
      dragging = false;
      sincePublish = 0;
      position.velocity = THREE.MathUtils.clamp(velocity, -12, 12);
      position.target = Math.round(position.value + position.velocity * 0.25);
    },
    dispose() {
      cancelAnimationFrame(frame);
      frame = 0;
      reels.forEach(({ video, live, still }) => { video.pause(); video.removeAttribute("src"); video.load(); live.dispose(); still.dispose(); });
      pictures.forEach((material) => material.map.dispose());
      scene.traverse((object) => { object.geometry?.dispose(); object.material?.dispose(); });
      lamp.dispose();
      renderer.dispose();
    },
  };
}
