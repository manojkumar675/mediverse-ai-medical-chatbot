import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ParticleField({ count = 200 }) {
  const meshRef = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      const speed = Math.random() * 0.5 + 0.1;
      const size = Math.random() * 0.05 + 0.02;
      temp.push({ x, y, z, speed, size });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    particles.forEach((particle, i) => {
      const { x, y, z, speed } = particle;
      dummy.position.set(
        x + Math.sin(time * speed + i) * 0.5,
        y + Math.cos(time * speed + i * 0.5) * 0.5,
        z + Math.sin(time * speed * 0.5 + i) * 0.3
      );
      dummy.scale.setScalar(
        particle.size * (1 + Math.sin(time * 2 + i) * 0.3)
      );
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#818cf8"
        emissive="#6366f1"
        emissiveIntensity={2}
        transparent
        opacity={0.6}
      />
    </instancedMesh>
  );
}