import * as THREE from "three";
export function sculpture() {
  const TAU = Math.PI * 2;
  class Knot extends THREE.Curve<THREE.Vector3> {
    constructor() {
      super();
    }
    getPoint(t: number) {
      const a = t * TAU;
      return new THREE.Vector3(
        Math.sin(a) + 2 * Math.sin(2 * a),
        Math.cos(a) - 2 * Math.cos(2 * a),
        -1.26 * Math.sin(3 * a),
      ).applyAxisAngle(new THREE.Vector3(0, 0, 1), -0.38);
    }
  }
  const path = new Knot();
  path.arcLengthDivisions = 1200;
  const count = 300;
  const frames = path.computeFrenetFrames(count, true);
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.TubeGeometry(path, 400, 0.74, 64, true),
    new THREE.MeshStandardMaterial({ color: "#081465" }),
  );
  group.add(core);
  const rib = new THREE.TorusGeometry(0.775, 0.065, 8, 64);
  const material = new THREE.MeshStandardMaterial({
    color: "#153cff",
    metalness: 0.29,
    roughness: 0.32,
  });
  const rings = new THREE.InstancedMesh(rib, material, count);
  for (let i = 0; i < count; i++) {
    const matrix = new THREE.Matrix4().makeBasis(
      frames.normals[i],
      frames.binormals[i],
      frames.tangents[i],
    );
    matrix.setPosition(path.getPointAt(i / count));
    rings.setMatrixAt(i, matrix);
  }
  group.add(rings);
  const bounds = new THREE.Box3().setFromObject(group);
  group.position.sub(bounds.getCenter(new THREE.Vector3()));
  const root = new THREE.Group();
  root.add(group);
  const key = new THREE.DirectionalLight(0xfffaff, 3.5);
  key.position.set(-3, 5, 4);
  const rim = new THREE.DirectionalLight(0xaccfff, 4);
  rim.position.set(4, 2, -2);
  root.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x4953ff, 1.1));
  return root;
}
