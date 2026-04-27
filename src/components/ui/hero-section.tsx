import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Shape, ExtrudeGeometry, Group } from "three";

// Ensure JSX intrinsic elements for r3f are aware of three primitives
void THREE;

const Box = ({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) => {
  const shape = new Shape();
  const angleStep = Math.PI * 0.5;
  const radius = 1;
  shape.absarc(2, 2, radius, angleStep * 0, angleStep * 1);
  shape.absarc(-2, 2, radius, angleStep * 1, angleStep * 2);
  shape.absarc(-2, -2, radius, angleStep * 2, angleStep * 3);
  shape.absarc(2, -2, radius, angleStep * 3, angleStep * 4);
  const extrudeSettings = {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 20,
    curveSegments: 20,
  };
  const geometry = new ExtrudeGeometry(shape, extrudeSettings);
  geometry.center();

  return (
    <mesh geometry={geometry} position={position} rotation={rotation}>
      <meshPhysicalMaterial color="#3b82f6" metalness={0.9} roughness={0.3} reflectivity={0.5} clearcoat={0.8} emissive="#0ea5e9" emissiveIntensity={0.15} />
    </mesh>
  );
};

const AnimatedBoxes = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const groupRef = useRef<Group>(null as any);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.x += delta * 0.05;
  });
  const boxes = Array.from({ length: 50 }, (_, index) => ({
    position: [(index - 25) * 0.75, 0, 0] as [number, number, number],
    rotation: [(index - 10) * 0.1, Math.PI / 2, 0] as [number, number, number],
    id: index,
  }));
  return (
    <group ref={groupRef}>
      {boxes.map((box) => (
        <Box key={box.id} position={box.position} rotation={box.rotation} />
      ))}
    </group>
  );
};

export const Scene = () => (
  <div className="absolute inset-0 w-full h-full">
    <Canvas camera={{ position: [5, 5, 20], fov: 40 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#3b82f6" />
      <directionalLight position={[-10, -10, -5]} intensity={0.4} color="#0ea5e9" />
      <AnimatedBoxes />
    </Canvas>
  </div>
);
