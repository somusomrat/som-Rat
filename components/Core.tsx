
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '../constants';

// Fix: Map intrinsic elements to variables to bypass JSX type errors
const Mesh = 'mesh' as any;
const SphereGeometry = 'sphereGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const PointLight = 'pointLight' as any;

export const Core: React.FC = () => {
  const coreRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    coreRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.1);
  });

  return (
    <Mesh ref={coreRef}>
      <SphereGeometry args={[1.5, 32, 32]} />
      <MeshStandardMaterial 
        color={COLORS.CORE_GLOW} 
        emissive={COLORS.CYAN} 
        emissiveIntensity={10} 
        toneMapped={false}
      />
      <PointLight intensity={5} distance={10} color={COLORS.CYAN} />
    </Mesh>
  );
};
