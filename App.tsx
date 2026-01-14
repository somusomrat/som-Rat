
import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import { Bloom, EffectComposer, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { Experience } from './components/Experience';
import { Overlay } from './components/Overlay';
import { Editor } from './components/Editor';
import { PORTFOLIO_CONFIG, PROJECTS as INITIAL_PROJECTS } from './constants';

const ThreeColor = 'color' as any;
const ThreeFog = 'fog' as any;

const App: React.FC = () => {
  // Load from localStorage or use defaults
  const [config, setConfig] = useState(() => {
    const saved = localStorage.getItem('cybercube_config');
    return saved ? JSON.parse(saved) : PORTFOLIO_CONFIG;
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('cybercube_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [isEditing, setIsEditing] = useState(false);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('cybercube_config', JSON.stringify(config));
    localStorage.setItem('cybercube_projects', JSON.stringify(projects));
  }, [config, projects]);

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden">
      <Canvas
        shadows
        camera={{ position: [0, 2, 12], fov: 45 }}
        gl={{ antialias: false, alpha: false, stencil: false, depth: true }}
        dpr={[1, 2]}
      >
        <ThreeColor attach="background" args={['#010409']} />
        <ThreeFog attach="fog" args={['#010409', 8, 30]} />
        
        <Suspense fallback={null}>
          <ScrollControls pages={4} damping={0.3}>
            {/* Pass projects to Experience for Cube Grid calculations */}
            <Experience projects={projects} />
            
            <Scroll html>
              <Overlay config={config} projects={projects} />
            </Scroll>
          </ScrollControls>
        </Suspense>

        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.2} radius={0.3} />
          <Noise opacity={0.08} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
          <ChromaticAberration offset={[0.0015, 0.0015]} />
        </EffectComposer>
      </Canvas>

      {/* Editor Toggle Button */}
      <button 
        onClick={() => setIsEditing(!isEditing)}
        className="fixed top-8 right-8 z-[100] p-3 bg-slate-900/80 border border-cyan-500/30 text-cyan-400 hover:text-white hover:border-cyan-400 rounded-full backdrop-blur-md transition-all shadow-lg pointer-events-auto group"
        title="Toggle System Editor"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-transform duration-500 ${isEditing ? 'rotate-90' : 'group-hover:rotate-45'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Editor Panel */}
      <Editor 
        isOpen={isEditing} 
        config={config} 
        setConfig={setConfig} 
        projects={projects} 
        setProjects={setProjects} 
      />
    </div>
  );
};

export default App;
