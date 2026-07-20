"use client";

import { Float, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function InterfaceStack({ reduced, mobile }: { reduced: boolean; mobile: boolean }) {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!group.current || reduced || document.hidden) return;
    group.current.rotation.y += ((state.pointer.x * 0.18) - group.current.rotation.y) * Math.min(delta * 2.5, 1);
    group.current.rotation.x += ((-state.pointer.y * 0.1) - group.current.rotation.x) * Math.min(delta * 2.5, 1);
  });
  const scale = mobile ? 0.66 : 0.9;

  return (
    <group ref={group} scale={scale} rotation={[-0.08, -0.25, 0.02]}>
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.08} floatIntensity={0.22}>
        <RoundedBox args={[3.8, 2.45, 0.12]} radius={0.08} smoothness={3} position={[0, 0, 0]}>
          <meshStandardMaterial color="#171713" roughness={0.72} metalness={0.08} />
        </RoundedBox>
        <mesh position={[0, 0.88, 0.072]}><boxGeometry args={[3.45, 0.08, 0.02]} /><meshBasicMaterial color="#f6cc45" /></mesh>
        {[0.5, 0.18, -0.14, -0.46].map((y, index) => <mesh key={y} position={[-0.52 + (index % 2) * 0.22, y, 0.08]}><boxGeometry args={[index === 1 ? 2.08 : 2.42, 0.07, 0.025]} /><meshBasicMaterial color={index === 2 ? "#5bbfe6" : "#eee9dc"} /></mesh>)}
        <mesh position={[-1.45, -0.82, 0.085]}><boxGeometry args={[0.38, 0.38, 0.025]} /><meshBasicMaterial color="#d94736" /></mesh>
      </Float>
      <RoundedBox args={[2.85, 1.8, 0.1]} radius={0.07} smoothness={3} position={[1.15, -0.55, -0.64]} rotation={[0.02, -0.04, -0.04]}>
        <meshStandardMaterial color="#f6cc45" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[2.2, 1.35, 0.1]} radius={0.07} smoothness={3} position={[-1.15, 0.82, -1.05]} rotation={[-0.03, 0.05, 0.04]}>
        <meshStandardMaterial color="#68c4e5" roughness={0.86} />
      </RoundedBox>
    </group>
  );
}

export default function HeroScene({ reduced = false, mobile = false }: { reduced?: boolean; mobile?: boolean }) {
  return (
    <Canvas dpr={mobile ? [1, 1.25] : [1, 1.6]} camera={{ position: [0, 0, 6.7], fov: 42 }} gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }} frameloop={reduced ? "demand" : "always"}>
      <ambientLight intensity={2.6} />
      <directionalLight position={[4, 5, 5]} intensity={3.2} />
      <InterfaceStack reduced={reduced} mobile={mobile} />
    </Canvas>
  );
}

