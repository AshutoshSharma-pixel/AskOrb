"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Core() {
  const mesh = useRef<THREE.Mesh>(null!);
  const halo = useRef<THREE.Mesh>(null!);
  useFrame((state, dt) => {
    mesh.current.rotation.y += dt * 0.12;
    mesh.current.rotation.x += dt * 0.05;
    const px = state.pointer.x * 0.35;
    const py = state.pointer.y * 0.25;
    state.camera.position.x += (px - state.camera.position.x) * 0.04;
    state.camera.position.y += (py - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.015;
    halo.current.scale.setScalar(s * 1.18);
  });
  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.7}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.25, 24]} />
        <MeshDistortMaterial
          color="#6d4df0"
          emissive="#2a1a78"
          emissiveIntensity={0.9}
          roughness={0.08}
          metalness={0.55}
          distort={0.38}
          speed={1.4}
        />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[1.25, 48, 48]} />
        <meshBasicMaterial color="#b9a6ff" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>
    </Float>
  );
}

function Ring({ radius, tilt, speed, color }: { radius: number; tilt: number; speed: number; color: string }) {
  const ref = useRef<THREE.Group>(null!);
  const dot = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.rotation.z = state.clock.elapsedTime * speed;
  });
  return (
    <group rotation={[tilt, 0, 0]}>
      <group ref={ref}>
        <mesh>
          <torusGeometry args={[radius, 0.004, 8, 200]} />
          <meshBasicMaterial color={color} transparent opacity={0.45} />
        </mesh>
        <mesh ref={dot} position={[radius, 0, 0]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#e9cf98" />
        </mesh>
      </group>
    </group>
  );
}

export default function OrbScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={60} color="#e9cf98" />
      <pointLight position={[-4, -2, 3]} intensity={50} color="#8b6cf6" />
      <Core />
      <Ring radius={1.85} tilt={1.15} speed={0.18} color="#b9a6ff" />
      <Ring radius={2.35} tilt={-0.7} speed={-0.12} color="#e9cf98" />
      <Ring radius={2.9} tilt={0.35} speed={0.07} color="#8b6cf6" />
      <Sparkles count={110} scale={[9, 6, 6]} size={2.2} speed={0.25} color="#e9cf98" opacity={0.7} />
      <Sparkles count={70} scale={[7, 5, 5]} size={1.6} speed={0.15} color="#b9a6ff" opacity={0.6} />
    </Canvas>
  );
}
