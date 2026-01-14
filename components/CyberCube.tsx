
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';
import { CUBE_DIMENSION, SPACING, COLORS } from '../constants';
import { ProjectData } from '../types';

const Group = 'group' as any;
const Mesh = 'mesh' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const LineSegments = 'lineSegments' as any;
const EdgesGeometry = 'edgesGeometry' as any;
const LineBasicMaterial = 'lineBasicMaterial' as any;

interface CyberCubeProps {
  projects: ProjectData[];
}

export const CyberCube: React.FC<CyberCubeProps> = ({ projects }) => {
  const scroll = useScroll();
  const meshRefs = useRef<THREE.Mesh[]>([]);

  const pieces = useMemo(() => {
    const items = [];
    const half = (CUBE_DIMENSION - 1) / 2;
    for (let x = 0; x < CUBE_DIMENSION; x++) {
      for (let y = 0; y < CUBE_DIMENSION; y++) {
        for (let z = 0; z < CUBE_DIMENSION; z++) {
          const ix = (x - half) * SPACING;
          const iy = (y - half) * SPACING;
          const iz = (z - half) * SPACING;

          // Portfolio layout: use the projects length to define grid spread
          // We still have 27 blocks, so we map them to the project list or just space them
          const px = (items.length % 9 - 4) * 2.5;
          const py = Math.floor(items.length / 9 - 1) * 3.5;
          const pz = -2;

          const dir = new THREE.Vector3(ix, iy, iz).normalize();
          const ax = dir.x * 8;
          const ay = dir.y * 8;
          const az = dir.z * 8;

          items.push({
            id: `${x}-${y}-${z}`,
            home: [ix, iy, iz],
            portfolio: [px, py, pz],
            about: [ax, ay, az],
            contact: [0, 0, 0],
            noise: [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]
          });
        }
      }
    }
    return items;
  }, [projects.length]); // Re-calculate if project count changes

  useFrame(() => {
    const offset = scroll.offset;

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const data = pieces[i];
      if (!data) return;
      
      let targetPos = new THREE.Vector3();
      let targetScale = 1;

      if (offset < 0.33) {
        const a = offset / 0.33;
        targetPos.lerpVectors(new THREE.Vector3(...data.home), new THREE.Vector3(...data.portfolio), a);
      } else if (offset < 0.66) {
        const a = (offset - 0.33) / 0.33;
        targetPos.lerpVectors(new THREE.Vector3(...data.portfolio), new THREE.Vector3(...data.about), a);
      } else {
        const a = (offset - 0.66) / 0.34;
        targetPos.lerpVectors(new THREE.Vector3(...data.about), new THREE.Vector3(...data.contact), a);
        targetScale = 1 - a;
      }

      mesh.position.copy(targetPos).add(new THREE.Vector3(...data.noise).multiplyScalar(0.05));
      mesh.scale.setScalar(targetScale);
      
      mesh.rotation.x += 0.005 + (offset * 0.02);
      mesh.rotation.y += 0.005 + (offset * 0.01);
    });
  });

  return (
    <Group>
      {pieces.map((piece, i) => (
        <Mesh
          key={piece.id}
          ref={(el: THREE.Mesh) => (meshRefs.current[i] = el!)}
        >
          <BoxGeometry args={[1, 1, 1]} />
          <MeshStandardMaterial
            color="#050505"
            emissive={COLORS.CYAN}
            emissiveIntensity={0.6}
            roughness={0.05}
            metalness={1}
          />
          <LineSegments>
            <EdgesGeometry args={[new THREE.BoxGeometry(1.02, 1.02, 1.02)]} />
            <LineBasicMaterial 
              color={COLORS.CYAN} 
              linewidth={2} 
              transparent 
              opacity={0.8} 
              blending={THREE.AdditiveBlending}
            />
          </LineSegments>
        </Mesh>
      ))}
    </Group>
  );
};
