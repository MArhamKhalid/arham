"use client";
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

// 3D Sci-Fi Hologram Globe Component
const HologramSphere = () => {
  const innerEarthRef = useRef(null);
  const outerGridRef = useRef(null);

  useFrame((state, delta) => {
    if (innerEarthRef.current) {
      innerEarthRef.current.rotation.y += delta * 0.25;
    }
    if (outerGridRef.current) {
      outerGridRef.current.rotation.y -= delta * 0.2;
      outerGridRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <group>
        {/* Inner Core */}
        <mesh ref={innerEarthRef}>
          <sphereGeometry args={[2.5, 32, 32]} />
          <meshStandardMaterial
            color="#5eb87f"
            emissive="#5eb87f"
            emissiveIntensity={1.0}
            wireframe={true}
            transparent={true}
            opacity={0.3}
          />
        </mesh>

        {/* Outer Grid Wireframe Shell */}
        <mesh ref={outerGridRef} scale={[1.15, 1.15, 1.15]}>
          <icosahedronGeometry args={[2.6, 3]} /> 
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#FFFFFF"
            emissiveIntensity={2.5}
            wireframe={true}
            transparent={true}
            opacity={1}
          />
        </mesh>
      </group>
    </Float>
  );
};

export default function Floating3DBox() {
  const boxWrapperRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Sirf rotation hogi, position bilkul fixed rahegi top-right par
      gsap.to(boxWrapperRef.current, {
        rotation: 360,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={boxWrapperRef}
      // Fixed top-right corner, non-stretching fixed dimensions
      className="fixed -right-16 -top-16 w-[450px] h-[450px] md:w-[600px] md:h-[400vh] pointer-events-none overflow-visible z-10"
    >
      <Canvas camera={{ position: [0, 0, 7] }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={2.5} />
        <HologramSphere />
      </Canvas>
    </div>
  );
}