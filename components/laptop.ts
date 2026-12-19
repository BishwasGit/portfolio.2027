import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// A small code editor drawn directly onto the screen texture. No remote fonts or frame loop.
function editor() {
  const surface = document.createElement("canvas");
  surface.width = 1440;
  surface.height = 900;
  const c = surface.getContext("2d")!;
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const text = (s: string, x: number, y: number, color: string, size = 42) => {
    c.font = "bold " + size + "px Consolas, monospace";
    c.fillStyle = color;
    c.fillText(s, x, y);
  };
  const sky = c.createLinearGradient(0, 0, 1320, 840);
  sky.addColorStop(0, "#162445");
  sky.addColorStop(1, "#090f25");
  c.fillStyle = sky;
  c.fillRect(0, 0, 1440, 900);
  rect(0, 0, 1440, 90, "#25345a");
  ["#ff786c", "#ffd75f", "#5fe5af"].forEach((color, i) => {
    c.beginPath();
    c.arc(53 + 46 * i, 45, 14, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  });
  rect(222, 0, 358, 90, "#162445");
  rect(222, 0, 358, 5, "#6196ff");
  text("✦  page.tsx", 270, 57, "#86e0ff", 36);
  text("profile.ts", 644, 58, "#afbdd8", 35);
  rect(0, 90, 112, 755, "#101b36");
  const pink = "#fa90ce",
    blue = "#72caff",
    white = "#f2f5ff",
    green = "#97f8d0",
    violet = "#bdabff";
  const lines: [string, string][][] = [
    [
      ["import ", pink],
      ["Skills ", white],
      ["from ", pink],
      ['"@/components/Skills"', green],
    ],
    [],
    [
      ["export default ", pink],
      ["function ", violet],
      ["Home", blue],
      ["() {", white],
    ],
    [
      ["  return ", pink],
      ["(", white],
    ],
    [
      ["    <section ", blue],
      ["id=", violet],
      ['"skills"', green],
      [">", blue],
    ],
    [
      ["      <h2>", blue],
      ["Skills", white],
      ["</h2>", blue],
    ],
    [
      ["      <Skills ", green],
      ["/>", blue],
    ],
    [["    </section>", blue]],
    [["  )", white]],
    [["}", white]],
  ];
  lines.forEach((line, i) => {
    const y = 168 + i * 66;
    if (i === 6) rect(112, y - 49, 1328, 66, "#1d3359");
    text(String(i + 1).padStart(2, " "), 38, y, "#8799bd", 34);
    let x = 151;
    line.forEach(([s, color]) => {
      text(s, x, y, color);
      x += c.measureText(s).width;
    });
    if (i === 6) rect(x + 4, y - 37, 4, 47, "#8ed8ff");
  });
  rect(0, 839, 1440, 61, "#2958f2");
  text("⑂ main", 40, 880, white, 32);
  text("TypeScript React", 1080, 880, white, 31);
  const texture = new THREE.CanvasTexture(surface);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
export function laptop() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.rotation.set(0.37, -0.48, 0.065);
  body.position.set(0.03, -0.34, 0);
  root.add(body);
  const metal = new THREE.MeshStandardMaterial({
    color: 0x9eafcf,
    roughness: 0.33,
    metalness: 0.42,
  });
  const black = new THREE.MeshStandardMaterial({
    color: 0x111728,
    roughness: 0.5,
  });
  const key = new THREE.MeshStandardMaterial({ color: 0x202a45 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x235aff });
  const pad = new THREE.MeshStandardMaterial({
    color: 0x8597b6,
    roughness: 0.45,
    metalness: 0.28,
  });
  function block(
    parent: THREE.Group,
    material: THREE.Material,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    r = 0.05,
  ) {
    const mesh = new THREE.Mesh(
      new RoundedBoxGeometry(w, h, d, 3, r),
      material,
    );
    mesh.position.set(x, y, z);
    parent.add(mesh);
  }
  block(body, metal, 5.7, 0.2, 3.7, 0, -1.33, 0.2, 0.098);
  block(body, black, 5.44, 0.05, 3.48, 0, -1.43, 0.16, 0.021);
  block(body, pad, 2.14, 0.022, 1.02, 0, -1.23, 1.39, 0.01);
  block(body, black, 5.18, 0.032, 2.1, 0, -1.22, -0.37, 0.016);
  const keys = new THREE.InstancedMesh(
    new RoundedBoxGeometry(0.329, 0.071, 0.286, 2, 0.033),
    key,
    5 * 14 + 8,
  );
  let index = 0;
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 14; col++) {
      if (row === 5 && col >= 4 && col <= 9) continue;
      keys.setMatrixAt(
        index++,
        new THREE.Matrix4().makeTranslation(
          (col - 6.5) * 0.362,
          -1.17,
          row * 0.34 - 1.22,
        ),
      );
    }
  }
  body.add(keys);
  block(body, blue, 2.11, 0.071, 0.29, 0, -1.17, 0.48, 0.033);
  block(body, black, 4.8, 0.16, 0.16, 0, -1.2, -1.51);
  for (const x of [-2.85, 2.85])
    for (const z of [-0.94, -0.46])
      block(body, black, 0.015, 0.065, 0.3, x, -1.33, z);
  const lid = new THREE.Group();
  body.add(lid);
  lid.position.set(0, -1.19, -1.52);
  lid.rotation.x = -0.18;
  block(lid, metal, 5.7, 3.73, 0.16, 0, 1.86, 0, 0.08);
  block(lid, black, 5.65, 3.68, 0.065, 0, 1.86, 0.07, 0.032);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(5.42, 3.385),
    new THREE.MeshBasicMaterial({ map: editor() }),
  );
  screen.position.set(0, 1.86, 0.107);
  lid.add(screen);
  block(lid, pad, 0.045, 0.045, 0.018, 0, 3.636, 0.11, 0.008);
  const light = new THREE.DirectionalLight(0xffffff, 2.35);
  light.position.set(-3, 6, 4);
  const rim = new THREE.DirectionalLight(0x8cbaff, 4.1);
  rim.position.set(4, 2, -4);
  root.add(light, rim, new THREE.HemisphereLight(0xf3f7ff, 0x7182d7, 1.55));
  return root;
}
