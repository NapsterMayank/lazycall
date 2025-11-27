"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import VoiceCore from "./VoiceCore";

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <VoiceCore />
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  );
}
