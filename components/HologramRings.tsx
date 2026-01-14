
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '../constants';

// Fix: Map intrinsic elements to variables to bypass JSX type errors
const Group = 'group' as any;
const Mesh = 'mesh' as any;
const TorusGeometry = 'torusGeometry' as any;
const MeshBasicMaterial = 'meshBasicMaterial' as any;

export const HologramRings: React.FC = () => {
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const ring3Ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    ring1Ref.current.rotation.x = time * 0.5;
    ring1Ref.current.rotation.y = time * 0.3;
    
    ring2Ref.current.rotation.y = time * -0.4;
    ring2Ref.current.rotation.z = time * 0.2;
    
    ring3Ref.current.rotation.z = time * 0.6;
    ring3Ref.current.rotation.x = time * -0.2;
  });

  return (
    <Group>
      <Mesh ref={ring1Ref}>
        <TorusGeometry args={[7, 0.02, 16, 100]} />
        <MeshBasicMaterial color={COLORS.CYAN} transparent opacity={0.3} />
      </Mesh>
      <Mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <TorusGeometry args={[8.5, 0.02, 16, 100]} />
        <MeshBasicMaterial color={COLORS.BLUE_GLOW} transparent opacity={0.2} />
      </Mesh>
      <Mesh ref={ring3Ref} rotation={[0, Math.PI / 4, 0]}>
        <TorusGeometry args={[10, 0.01, 16, 100]} />
        <MeshBasicMaterial color={COLORS.CORE_GLOW} transparent opacity={0.1} />
      </Mesh>
    </Group>
  );
};
