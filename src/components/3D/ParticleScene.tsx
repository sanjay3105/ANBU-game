'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

const COLORS = [
  new THREE.Color('#ff6eb4'),
  new THREE.Color('#c084fc'),
  new THREE.Color('#00f5ff'),
  new THREE.Color('#4ade80'),
  new THREE.Color('#fbbf24'),
];

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const count = 160;

  const { positions, speeds, drifts, colorArray } = useMemo(() => {
    const positions: THREE.Vector3[] = [];
    const speeds: number[] = [];
    const drifts: number[] = [];
    const colorArray = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 6
        )
      );
      speeds.push(Math.random() * 0.015 + 0.005);
      drifts.push((Math.random() - 0.5) * 0.004);
      const c = COLORS[Math.floor(Math.random() * COLORS.length)];
      colorArray[i * 3] = c.r;
      colorArray[i * 3 + 1] = c.g;
      colorArray[i * 3 + 2] = c.b;
    }
    return { positions, speeds, drifts, colorArray };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < count; i++) {
      positions[i].y += speeds[i];
      positions[i].x += drifts[i];
      if (positions[i].y > 11) positions[i].y = -11;
      dummy.position.copy(positions[i]);
      dummy.scale.setScalar(Math.random() * 0.03 + 0.02);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial vertexColors transparent opacity={0.6} />
      <instancedBufferAttribute attach="instanceColor" args={[colorArray, 3]} />
    </instancedMesh>
  );
}

export default function ParticleScene() {
  return (
    <Canvas
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
      camera={{ position: [0, 0, 10], fov: 60 }}
      gl={{ antialias: false, alpha: true }}
    >
      <Particles />
    </Canvas>
  );
}
