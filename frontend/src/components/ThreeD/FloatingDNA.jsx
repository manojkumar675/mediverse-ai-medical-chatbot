import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingDNA() {
  const groupRef = useRef();
  const helixPoints = useMemo(() => {
    const points = [];
    const turns = 4;
    const pointsPerTurn = 20;
    const totalPoints = turns * pointsPerTurn;
    const height = 6;
    const radius = 1.2;

    for (let i = 0; i < totalPoints; i++) {
      const t = i / totalPoints;
      const angle = t * turns * Math.PI * 2;
      const y = (t - 0.5) * height;

      // Strand 1
      points.push({
        strand: 1,
        position: [
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius,
        ],
        angle,
        t,
      });

      // Strand 2
      points.push({
        strand: 2,
        position: [
          Math.cos(angle + Math.PI) * radius,
          y,
          Math.sin(angle + Math.PI) * radius,
        ],
        angle,
        t,
      });
    }
    return points;
  }, []);

  const connectors = useMemo(() => {
    const conns = [];
    const turns = 4;
    const pointsPerTurn = 20;
    const totalPoints = turns * pointsPerTurn;
    const height = 6;
    const radius = 1.2;

    for (let i = 0; i < totalPoints; i += 3) {
      const t = i / totalPoints;
      const angle = t * turns * Math.PI * 2;
      const y = (t - 0.5) * height;

      conns.push({
        start: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        end: [
          Math.cos(angle + Math.PI) * radius,
          y,
          Math.sin(angle + Math.PI) * radius,
        ],
      });
    }
    return conns;
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.3;
      groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[2.5, 0, 0]}>
      {/* DNA Spheres */}
      {helixPoints.map((point, i) => (
        <mesh key={i} position={point.position}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color={point.strand === 1 ? "#6366f1" : "#ec4899"}
            emissive={point.strand === 1 ? "#6366f1" : "#ec4899"}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Connectors */}
      {connectors.map((conn, i) => {
        const start = new THREE.Vector3(...conn.start);
        const end = new THREE.Vector3(...conn.end);
        const mid = start.clone().lerp(end, 0.5);
        const direction = end.clone().sub(start);
        const length = direction.length();

        return (
          <mesh key={`conn-${i}`} position={mid}>
            <cylinderGeometry args={[0.02, 0.02, length, 8]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={0.3}
              transparent
              opacity={0.6}
            />
          </mesh>
        );
      })}

      {/* Center glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={1}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}