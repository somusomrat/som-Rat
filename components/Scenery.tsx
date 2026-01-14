
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '../constants';

const Group = 'group' as any;
const Mesh = 'mesh' as any;
const CylinderGeometry = 'cylinderGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const PlaneGeometry = 'planeGeometry' as any;
const IcosahedronGeometry = 'icosahedronGeometry' as any;

export const Scenery: React.FC = () => {
  const crystals = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      position: [
        Math.cos((i / 6) * Math.PI * 2) * 12,
        2,
        Math.sin((i / 6) * Math.PI * 2) * 12
      ] as [number, number, number],
      scale: [1, 4 + Math.random() * 4, 1] as [number, number, number],
      rotation: [0, Math.random() * Math.PI, 0] as [number, number, number]
    }));
  }, []);

  const shards = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10 + 5,
        (Math.random() - 0.5) * 15
      ] as [number, number, number],
      speed: 0.2 + Math.random() * 0.5
    }));
  }, []);

  const groundRef = useRef<THREE.Mesh>(null!);

  return (
    <Group>
      {/* Background Crystals */}
      {crystals.map((c, i) => (
        <Mesh key={i} position={c.position} scale={c.scale} rotation={c.rotation}>
          <CylinderGeometry args={[0.5, 1.2, 1, 6]} />
          <MeshStandardMaterial 
            color="#1e293b" 
            emissive={COLORS.CYAN} 
            emissiveIntensity={2} 
            metalness={1} 
            roughness={0} 
          />
        </Mesh>
      ))}

      {/* Floating Shards */}
      {shards.map((s, i) => (
        <FloatShard key={i} initialPos={s.position} speed={s.speed} />
      ))}

      {/* Ground Plane */}
      <Mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]} receiveShadow>
        <PlaneGeometry args={[100, 100]} />
        <MeshStandardMaterial 
          color="#020617" 
          roughness={0.8} 
          metalness={0.2}
          emissive="#000810"
        />
      </Mesh>
      
      {/* Volumetric glow from ground */}
      <PointLight position={[0, -3.5, 0]} intensity={5} distance={15} color={COLORS.CYAN} />
    </Group>
  );
};

const FloatShard = ({ initialPos, speed }: { initialPos: [number, number, number], speed: number }) => {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    ref.current.position.y = initialPos[1] + Math.sin(t) * 0.5;
    ref.current.rotation.x = t;
    ref.current.rotation.z = t * 0.5;
  });

  return (
    <Mesh ref={ref} position={initialPos}>
      <IcosahedronGeometry args={[0.3, 0]} />
      <MeshStandardMaterial 
        color="#0f172a" 
        emissive={COLORS.CYAN} 
        emissiveIntensity={1} 
        metalness={1}
      />
    </Mesh>
  );
};

const PointLight = 'pointLight' as any;
