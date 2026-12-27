import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function MilkDrop({
  position,
  scale,
  color,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * speed;
      ref.current.rotation.x += delta * (speed * 0.5);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.4}>
      <Sphere ref={ref} args={[1, 48, 48]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          roughness={0.08}
          metalness={0.05}
          distort={0.32}
          speed={2.2}
        />
      </Sphere>
    </Float>
  );
}

export const MilkThreeScene: React.FC = () => {
  return (
    <div className="w-full h-72 sm:h-96 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 4]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#FFD426" />

        {/* Central glossy creamy milk orb */}
        <MilkDrop position={[0, 0, 0]} scale={1.45} color="#FFFDF2" speed={0.4} />
        {/* Orbiting golden ghee / butter droplet */}
        <MilkDrop position={[-2.1, 0.8, -0.5]} scale={0.55} color="#FFD426" speed={0.8} />
        {/* Orbiting royal blue & fresh milk droplets */}
        <MilkDrop position={[2.2, -0.6, -0.3]} scale={0.65} color="#1FB6FF" speed={0.6} />
        <MilkDrop position={[1.5, 1.2, -1]} scale={0.38} color="#FFFDF2" speed={1.1} />
        <MilkDrop position={[-1.6, -1.1, -0.8]} scale={0.42} color="#F28C28" speed={0.9} />
      </Canvas>
    </div>
  );
};
