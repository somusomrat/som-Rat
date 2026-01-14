
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Float, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { CyberCube } from './CyberCube';
import { Scenery } from './Scenery';
import { Core } from './Core';
import { ProjectData } from '../types';

const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;
const SpotLight = 'spotLight' as any;
const Group = 'group' as any;

interface ExperienceProps {
  projects: ProjectData[];
}

export const Experience: React.FC<ExperienceProps> = ({ projects }) => {
  const scroll = useScroll();
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const offset = scroll.offset; // 0 to 1
    const { camera, mouse } = state;

    // Camera Spline Path Simulation
    const tPos = new THREE.Vector3();
    const lookAt = new THREE.Vector3(0, 0, 0);

    if (offset < 0.33) {
      const alpha = offset / 0.33;
      tPos.lerpVectors(new THREE.Vector3(0, 2, 12), new THREE.Vector3(-5, 3, 15), alpha);
    } else if (offset < 0.66) {
      const alpha = (offset - 0.33) / 0.33;
      tPos.lerpVectors(new THREE.Vector3(-5, 3, 15), new THREE.Vector3(0, 0.5, 4), alpha);
    } else {
      const alpha = (offset - 0.66) / 0.34;
      tPos.lerpVectors(new THREE.Vector3(0, 0.5, 4), new THREE.Vector3(0, 10, 15), alpha);
      lookAt.y = alpha * 5;
    }

    camera.position.lerp(tPos, 0.1);
    camera.lookAt(lookAt);

    camera.position.x += mouse.x * 0.5;
    camera.position.y += mouse.y * 0.5;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, offset * Math.PI * 2, 0.05);
    }
  });

  return (
    <>
      <AmbientLight intensity={0.1} />
      <PointLight position={[0, 10, 0]} intensity={1.5} color="#00f3ff" />
      <SpotLight 
        position={[10, 10, 10]} 
        angle={0.5} 
        penumbra={1} 
        intensity={2} 
        castShadow 
        color="#3b82f6" 
      />
      
      <Environment preset="night" />

      <Group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          {/* CyberCube now uses the dynamic projects for layout logic */}
          <CyberCube projects={projects} />
          <Core />
        </Float>
        
        <Scenery />
      </Group>

      <ContactShadows 
        opacity={0.4} 
        scale={20} 
        blur={2.4} 
        far={10} 
        resolution={256} 
        color="#000000" 
      />
    </>
  );
};
