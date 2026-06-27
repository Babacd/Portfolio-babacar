"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

function StarLayer({
  count,
  color,
  size,
  targetOpacity,
  depth,
  speed,
}: {
  count: number;
  color: string;
  size: number;
  targetOpacity: number;
  depth: number;
  speed: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const opacityTarget = useRef(targetOpacity);
  opacityTarget.current = targetOpacity;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * depth * 2;
      arr[i * 3 + 1] = (Math.random() - 0.5) * depth * 2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * depth * 2;
    }
    return arr;
  }, [count, depth]);

  useFrame((state, delta) => {
    const p = ref.current;
    if (!p) return;
    p.rotation.y += delta * speed;
    p.rotation.x += delta * speed * 0.3;
    // subtle mouse parallax
    const tx = state.pointer.x * 0.25;
    const ty = state.pointer.y * 0.25;
    p.position.x += (tx - p.position.x) * 0.03;
    p.position.y += (-ty - p.position.y) * 0.03;
    const mat = p.material as THREE.PointsMaterial;
    mat.opacity += (opacityTarget.current - mat.opacity) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={targetOpacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene({ isDark }: { isDark: boolean }) {
  return (
    <>
      <StarLayer
        count={1700}
        color={isDark ? "#dfe5ff" : "#ffcf8a"}
        size={0.022}
        targetOpacity={isDark ? 0.95 : 0.22}
        depth={7}
        speed={0.018}
      />
      <StarLayer
        count={650}
        color={isDark ? "#8B7CFF" : "#F0B43A"}
        size={0.05}
        targetOpacity={isDark ? 0.8 : 0.55}
        depth={6}
        speed={0.026}
      />
      <StarLayer
        count={450}
        color={isDark ? "#34E0C0" : "#0D9488"}
        size={0.04}
        targetOpacity={isDark ? 0.55 : 0.4}
        depth={5.5}
        speed={0.032}
      />
    </>
  );
}

export default function SkyCanvas() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 1.2], fov: 72 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene isDark={isDark} />
    </Canvas>
  );
}
