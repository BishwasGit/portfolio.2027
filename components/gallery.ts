import * as THREE from "three";
import type { Project } from "@/content/profile";

export type Card = Pick<Project, "name" | "type" | "slug">;
export type Navigation = {
  dispose: () => void;
  reset: () => void;
  zoom: (step: number) => void;
};

const palette = [
  "#355df8",
  "#059a72",
  "#e75c23",
  "#693fca",
  "#0b92b7",
  "#c72d5c",
  "#1e7597",
  "#ac4c91",
  "#8052e1",
  "#177cb8",
  "#347175",
  "#b15430",
  "#5c56d4",
  "#2d5194",
];
// Paint each cover once. All repeated instances share these textures.
function cover(card: Card, index: number) {
  const surface = document.createElement("canvas");
  surface.width = 800;
  surface.height = 500;
  const ctx = surface.getContext("2d")!;
  const color = palette[index % palette.length];
  ctx.beginPath();
  ctx.roundRect(0, 0, 800, 500, 34);
  ctx.clip();
  const glow = ctx.createRadialGradient(490, 0, 10, 370, 80, 580);
  glow.addColorStop(0, color);
  glow.addColorStop(0.94, "#0a1430");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 800, 500);
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(0, 0, 800, 500);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#ffffff2e";
  for (let i = 0; i < 19; i++) {
    ctx.beginPath();
    ctx.ellipse(
      400,
      160,
      150 + 19 * i,
      60 + 12 * i,
      index * 0.38 + i * 0.028,
      0,
      Math.PI * 2,
    );
    ctx.stroke();
  }
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 23px monospace";
  ctx.fillText("BS. / " + String(index + 1).padStart(2, "0"), 38, 57);
  ctx.font = "40px Arial";
  ctx.fillText("↗", 720, 64);
  ctx.save();
  ctx.translate(400, 184);
  ctx.rotate(-0.15);
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#effaff";
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const box = (x: number, y: number, w: number, h: number, r = 10) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.stroke();
  };
  const line = (x: number, y: number, x2: number, y2: number) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  ctx.fillStyle = color;
  switch (card.slug) {
    case "mcp-orchestrator":
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        line(0, 0, 99, 0);
        box(85, -14, 28, 28, 14);
      }
      box(-40, -40, 80, 80, 24);
      ctx.fillStyle = "white";
      ctx.font = "bold 42px monospace";
      ctx.fillText("✦", -18, 15);
      break;
    case "google-sheets-mcp":
      box(-78, -87, 156, 174, 16);
      ctx.fillStyle = "white";
      box(-53, -44, 106, 96, 3);
      ctx.strokeStyle = color;
      ctx.lineWidth = 7;
      line(-59, -12, 59, -12);
      line(-59, 20, 59, 20);
      line(-13, -49, -13, 58);
      break;
    case "buy-sell-tickets":
      ctx.rotate(-0.23);
      box(-115, -53, 218, 117);
      ctx.rotate(0.4);
      box(-97, -49, 221, 121);
      line(54, -46, 54, 70);
      for (let x = -70; x < 30; x += 14) line(x, -20, x, 42);
      break;
    case "wc2026":
      box(-93, -93, 186, 186, 93);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(0, -42);
        ctx.rotate((2 * Math.PI) / 5);
      }
      ctx.closePath();
      ctx.fillStyle = "white";
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        line(0, -40, 0, -88);
        ctx.rotate((2 * Math.PI) / 5);
      }
      break;
    case "online-sessions":
      box(-100, -76, 156, 110, 31);
      box(-42, -28, 153, 106, 29);
      ctx.fillStyle = "white";
      for (const x of [-4, 34, 72]) box(x, 19, 9, 9, 5);
      break;
    case "youtube-videoautomation-n8n":
      box(-108, -69, 216, 138, 36);
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.moveTo(-21, -35);
      ctx.lineTo(38, 0);
      ctx.lineTo(-21, 35);
      ctx.fill();
      break;
    default:
      box(-105, -78, 210, 156, 30);
      ctx.fillStyle = "white";
      ctx.font = "bold 76px monospace";
      ctx.textAlign = "center";
      ctx.fillText(
        card.name.replace(/[^A-Z]/g, "").slice(0, 3) || "</>",
        0,
        28,
      );
  }
  ctx.restore();
  ctx.font = "bold 53px Arial";
  ctx.fillText(card.name, 40, 399, 720);
  ctx.font = "25px monospace";
  ctx.fillStyle = "#d8e9ff";
  ctx.fillText(card.type.toUpperCase(), 42, 453);
  const texture = new THREE.CanvasTexture(surface);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createGallery(
  canvas: HTMLCanvasElement,
  projects: Card[],
  select: (index: number) => void,
  open: (index: number) => void,
): Navigation {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
  const scene = new THREE.Scene();
  const geometry = new THREE.PlaneGeometry(3.78, 2.3625);
  const materials = projects.map(
    (p, i) =>
      new THREE.MeshBasicMaterial({
        map: cover(p, i),
        transparent: true,
        alphaTest: 0.1,
      }),
  );
  const tiles = Array.from(
    { length: 63 },
    () => new THREE.Mesh(geometry, materials[0]),
  );
  scene.add(...tiles);
  const pointer = new THREE.Vector2(5, 5);
  const ray = new THREE.Raycaster();
  const target = new THREE.Vector2();
  const view = new THREE.Vector2();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const dx = 4.48,
    dy = 3.08;
  let scale = 1,
    active = 0,
    frame = 0,
    step = 1,
    hover: THREE.Object3D | undefined;
  let press:
    { x: number; y: number; start: THREE.Vector2; id: number } | undefined;
  const size = new THREE.Vector2();
  function draw() {
    frame = 0;
    const ease = reduced.matches ? 1 : 0.14;
    view.lerp(target, ease);
    step += (scale - step) * ease;
    camera.position.z = Math.max(8.2, 5.9 / camera.aspect) / step;
    camera.updateMatrixWorld();
    const cx = Math.round(view.x / dx),
      cy = Math.round(view.y / dy);
    let nearest = Infinity,
      next = 0;
    // Recycle a moving grid around the camera, including negative coordinates.
    tiles.forEach((tile, i) => {
      const col = cx + (i % 9) - 4,
        row = cy + Math.floor(i / 9) - 3;
      const index = THREE.MathUtils.euclideanModulo(
        col - row * 5,
        projects.length,
      );
      tile.userData.index = index;
      tile.material = materials[index];
      const x = col * dx - view.x + Math.sin(row * 2) * 0.84;
      const y = row * dy - view.y + Math.sin(col * 1.7) * 0.42;
      const depth = Math.cos(col * 3.1 + row * 1.7);
      tile.position.set(x, y, depth * 0.72 - 0.35);
      tile.rotation.set(y * 0.03, -x * 0.042, 0.047 * Math.sin(col + row * 2));
      const dist = x * x + y * y;
      if (dist < nearest) {
        nearest = dist;
        next = index;
      }
      tile.updateMatrixWorld();
    });
    if (next !== active) {
      active = next;
      select(active);
    }
    ray.setFromCamera(pointer, camera);
    hover = ray.intersectObjects(tiles, false)[0]?.object;
    canvas.style.cursor = press ? "grabbing" : hover ? "pointer" : "grab";
    let animating = false;
    for (const tile of tiles) {
      const end = hover === tile && !press ? 1.075 : 1;
      tile.scale.setScalar(THREE.MathUtils.lerp(tile.scale.x, end, ease));
      if (Math.abs(tile.scale.x - end) > 0.001) animating = true;
    }
    renderer.render(scene, camera);
    if (
      animating ||
      view.distanceTo(target) > 0.001 ||
      Math.abs(step - scale) > 0.001
    )
      request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    size.set(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    request();
  }
  function units() {
    return (
      (camera.position.z *
        2 *
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) /
      size.y
    );
  }
  function move(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    pointer.set(
      ((e.clientX - r.left) * 2) / r.width - 1,
      1 - ((e.clientY - r.top) * 2) / r.height,
    );
    if (press && e.pointerId === press.id) {
      target.set(
        press.start.x - (e.clientX - press.x) * units(),
        press.start.y + (e.clientY - press.y) * units(),
      );
    }
    request();
  }
  function down(e: PointerEvent) {
    if (press || e.button !== 0) return;
    press = {
      x: e.clientX,
      y: e.clientY,
      start: view.clone(),
      id: e.pointerId,
    };
    canvas.setPointerCapture(e.pointerId);
    move(e);
  }
  function up(e: PointerEvent) {
    if (!press || press.id !== e.pointerId) return;
    const click = Math.hypot(e.clientX - press.x, e.clientY - press.y) < 7;
    move(e);
    press = undefined;
    if (click) {
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(tiles, false)[0];
      if (hit) open(hit.object.userData.index);
    }
    request();
  }
  function leave() {
    pointer.set(5, 5);
    if (!press) request();
  }
  function cancel() {
    press = undefined;
    leave();
  }
  function wheel(e: WheelEvent) {
    if (e.ctrlKey) return;
    e.preventDefault();
    const speed = units() * (e.deltaMode === 1 ? 16 : 1);
    target.x += e.deltaX * speed;
    target.y -= e.deltaY * speed;
    request();
  }
  function zoom(delta: number) {
    scale = THREE.MathUtils.clamp(scale + delta * 0.12, 0.78, 1.35);
    request();
  }
  function reset() {
    target.set(0, 0);
    scale = 1;
    request();
  }
  function key(e: KeyboardEvent) {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    switch (e.key) {
      case "ArrowRight":
        target.x += dx;
        break;
      case "ArrowLeft":
        target.x -= dx;
        break;
      case "ArrowUp":
        target.y += dy;
        break;
      case "ArrowDown":
        target.y -= dy;
        break;
      case "Home":
        reset();
        break;
      case "Enter":
        open(active);
        break;
      default:
        return;
    }
    e.preventDefault();
    request();
  }
  const observer = new ResizeObserver(resize);
  const events = new AbortController();
  const { signal } = events;
  canvas.addEventListener("pointerdown", down, { signal });
  canvas.addEventListener("pointermove", move, { signal });
  canvas.addEventListener("pointerup", up, { signal });
  canvas.addEventListener("pointerleave", leave, { signal });
  canvas.addEventListener("pointercancel", cancel, { signal });
  canvas.addEventListener("wheel", wheel, { signal, passive: false });
  canvas.addEventListener("keydown", key, { signal });
  observer.observe(canvas);
  resize();
  return {
    zoom,
    reset,
    dispose() {
      observer.disconnect();
      events.abort();
      cancelAnimationFrame(frame);
      geometry.dispose();
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      renderer.dispose();
    },
  };
}
