"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function HeroBackground() {
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta * 0.3;
  });

  return (
    <>
      <Float
        speed={0.5}
        rotationIntensity={0.3}
        floatIntensity={0.5}
      >
        <mesh position={[-2, 1.5, -3]} scale={1.2}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial
            color="#5D3FC2"
            distort={0.3}
            speed={0.4}
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>

      <Float
        speed={0.7}
        rotationIntensity={0.5}
        floatIntensity={0.8}
      >
        <mesh position={[3, -1, -4]} scale={0.8}>
          <torusGeometry args={[0.8, 0.3, 16, 32]} />
          <MeshDistortMaterial
            color="#7B57EA"
            distort={0.4}
            speed={0.6}
            transparent
            opacity={0.12}
          />
        </mesh>
      </Float>

      <Float
        speed={0.4}
        rotationIntensity={0.2}
        floatIntensity={0.4}
      >
        <mesh position={[0, -2, -5]} scale={1.5}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            color="#2D176F"
            distort={0.2}
            speed={0.3}
            transparent
            opacity={0.08}
          />
        </mesh>
      </Float>

      <mesh position={[0, 0, -8]} scale={15}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#5D3FC2"
          transparent
          opacity={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

export function HeroThreeScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Only mount Three.js WebGL on desktop devices with fine pointer to eliminate mobile CPU main-thread blocking
    if (typeof window !== "undefined" && window.innerWidth >= 1024 && !window.matchMedia("(pointer: coarse)").matches) {
      setMounted(true);
    }
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <Canvas
        className="h-full w-full"
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: "low-power" }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 7]} intensity={0.8} />
        <directionalLight position={[-5, -5, -5]} intensity={0.4} />
        <HeroBackground />
      </Canvas>
    </div>
  );
}
