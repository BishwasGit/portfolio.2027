"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei/core/Float";
import { useEffect, useMemo, useRef } from "react";
import { sculpture } from "./sculpture";
import type { Group } from "three";
function Art() {
  const model = useMemo(() => sculpture(), []);
  const tilt = useRef(0);
  useEffect(() => {
    const change = (e: DeviceOrientationEvent) => {
      tilt.current = Math.max(-1, Math.min(1, (e.gamma || 0) / 40));
    };
    window.addEventListener("deviceorientation", change);
    return () => window.removeEventListener("deviceorientation", change);
  }, []);
  const ref = useRef<Group>(null);
  useFrame(({ pointer, gl }) => {
    if (gl.info.render.calls > 0)
      gl.domElement.closest(".visual")?.classList.add("ready");
    const r = ref.current!.rotation;
    r.x += (-pointer.y * 0.22 - r.x) * 0.06;
    r.y += (pointer.x * 0.32 + tilt.current * 0.14 - r.y) * 0.06;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.35}>
      <group ref={ref}>
        <primitive object={model} />
      </group>
    </Float>
  );
}
export default function Scene({ active }: { active: boolean }) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 1000], far: 3000 }}
      resize={{ debounce: 0 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
    >
      <Scale />
    </Canvas>
  );
}
function Scale() {
  const size = useThree((s) => s.size.width);
  return (
    <group scale={size / 8}>
      <Art />
    </group>
  );
}
