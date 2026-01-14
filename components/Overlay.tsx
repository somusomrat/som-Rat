
import React from 'react';
import { ProjectData } from '../types';

interface OverlayProps {
  config: any;
  projects: ProjectData[];
}

export const Overlay: React.FC<OverlayProps> = ({ config, projects }) => {
  const { IDENTITY, HERO, ABOUT, CONTACT } = config;

  return (
    <div className="w-screen pointer-events-none">
      {/* Header */}
      <div className="fixed top-0 left-0 w-full p-8 md:p-12 flex justify-between items-start z-50 pointer-events-auto">
        <div>
          <h1 className="text-2xl font-orbitron font-bold tracking-widest text-cyan-400">
            {IDENTITY.NAME}<span className="text-white">{IDENTITY.SURNAME}</span>
          </h1>
          <p className="text-[9px] tracking-[0.4em] uppercase text-cyan-800">{IDENTITY.VERSION}</p>
        </div>
        <div className="flex gap-8 text-[10px] tracking-[0.3em] text-slate-500 uppercase">
          <span>Explore The Nexus</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-24">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          {/* Avatar Slot */}
          <div className="relative group pointer-events-auto">
            <div className="w-48 h-48 md:w-64 md:h-64 relative">
              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent h-1/2 w-full animate-[scan_3s_ease-in-out_infinite] z-20 pointer-events-none"></div>
              
              {/* Frame Borders */}
              <div className="absolute -inset-2 border-t border-l border-cyan-500 w-8 h-8 z-10"></div>
              <div className="absolute -inset-2 border-t border-r border-cyan-500 w-8 h-8 ml-auto z-10 right-0"></div>
              <div className="absolute -inset-2 border-b border-l border-cyan-500 w-8 h-8 mt-auto z-10 bottom-0"></div>
              <div className="absolute -inset-2 border-b border-r border-cyan-500 w-8 h-8 ml-auto z-10 bottom-0 right-0"></div>

              {/* Image Container */}
              <div className="w-full h-full overflow-hidden bg-slate-900 border border-slate-800 relative grayscale hover:grayscale-0 transition-all duration-700">
                <img 
                  src={IDENTITY.AVATAR_URL} 
                  alt="Subject Identity" 
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay"></div>
              </div>

              {/* Status Indicator */}
              <div className="absolute -bottom-6 left-0 flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-500 animate-ping"></div>
                <span className="text-[8px] font-orbitron text-cyan-700 tracking-[0.3em] uppercase">Identity Verified</span>
              </div>
            </div>
          </div>

          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-5xl md:text-8xl font-orbitron font-bold text-white mb-6 leading-none animate-in fade-in slide-in-from-left duration-1000">
              {HERO.TITLE_TOP} <br /> <span className="text-cyan-500">{HERO.TITLE_BOTTOM}</span>
            </h2>
            <p className="text-lg text-slate-400 font-light leading-relaxed max-w-md animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
              {HERO.SUBTEXT} <br />
              <span className="text-cyan-800 font-bold block mt-4 animate-pulse">SCROLL TO TRANSMIT</span>
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-24 bg-gradient-to-r from-slate-950/60 to-transparent">
        <h2 className="text-4xl font-orbitron font-bold text-white mb-12 uppercase tracking-tighter flex items-center gap-4">
          <span className="w-12 h-[1px] bg-cyan-900"></span>
          Selected Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl pointer-events-auto">
          {projects.map((project) => (
            <div key={project.id} className="group bg-slate-900/40 backdrop-blur-xl border border-slate-800 p-6 rounded hover:border-cyan-500 transition-all cursor-pointer shadow-lg hover:shadow-cyan-500/10 relative overflow-hidden">
              <div className="h-44 bg-slate-950 rounded mb-4 overflow-hidden relative border border-slate-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                
                {/* Visual "Slot" Label */}
                <div className="absolute top-2 right-2 px-2 py-0.5 border border-cyan-500/30 rounded bg-slate-950/80 text-[8px] font-orbitron text-cyan-500 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Module {project.id}
                </div>
              </div>
              <h3 className="text-xl font-orbitron text-white mb-2 flex items-center gap-3">
                <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                {project.title}
              </h3>
              <p className="text-xs text-slate-500 uppercase tracking-widest leading-relaxed pl-5">{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="h-screen flex flex-col justify-center items-center px-8 text-center">
        <div className="max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-orbitron font-bold text-cyan-400 mb-8">{ABOUT.TITLE}</h2>
          <p className="text-xl text-slate-300 font-light leading-relaxed mb-10">
            {ABOUT.DESCRIPTION}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {ABOUT.SKILLS.map((skill: string, idx: number) => (
              <span key={idx} className="px-4 py-1 border border-cyan-900/50 rounded-full text-[10px] tracking-[0.2em] text-cyan-500 uppercase bg-cyan-950/20">
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-12 text-[10px] tracking-[0.5em] text-cyan-800 uppercase">
            {ABOUT.STATS.map((stat: any, idx: number) => (
              <span key={idx}>{stat.label}: {stat.value}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="h-screen flex flex-col justify-center items-center px-8">
        <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-2xl border border-slate-800 p-12 rounded-lg text-center pointer-events-auto shadow-2xl">
          <h2 className="text-3xl font-orbitron font-bold text-white mb-2 uppercase">{CONTACT.TITLE}</h2>
          <p className="text-cyan-500 text-xs tracking-widest mb-8 uppercase opacity-60">{CONTACT.SUBTITLE}</p>
          
          <div className="mb-8 space-y-2 text-center">
            <p className="text-sm text-slate-400 font-orbitron">{CONTACT.PHONE}</p>
            <p className="text-sm text-cyan-400 font-orbitron">{CONTACT.EMAIL}</p>
          </div>

          <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder={CONTACT.FORM_PLACEHOLDERS.IDENTITY} 
              className="w-full bg-slate-950 border border-slate-800 p-4 text-white focus:border-cyan-500 outline-none rounded transition-all text-xs tracking-widest placeholder:text-slate-700" 
            />
            <textarea 
              placeholder={CONTACT.FORM_PLACEHOLDERS.MESSAGE} 
              rows={4} 
              className="w-full bg-slate-950 border border-slate-800 p-4 text-white focus:border-cyan-500 outline-none rounded transition-all text-xs tracking-widest placeholder:text-slate-700" 
            />
            <button className="w-full bg-cyan-500 text-slate-950 font-bold py-4 uppercase tracking-[0.3em] hover:bg-white transition-all text-sm shadow-[0_0_20px_rgba(0,243,255,0.2)]">
              {CONTACT.BUTTON_TEXT}
            </button>
          </form>
        </div>
      </section>

      {/* Footer bar */}
      <div className="fixed bottom-0 left-0 w-full p-8 flex justify-between items-end z-50 pointer-events-none">
        <div className="text-[9px] tracking-[0.2em] text-slate-700 uppercase">
          Coord: {IDENTITY.COORDINATES}
        </div>
        
        <div className="flex gap-6 pointer-events-auto">
          {IDENTITY.SOCIALS.map((social: any, idx: number) => (
            <a key={idx} href={social.url} className="text-slate-500 hover:text-white transition-colors text-[10px] uppercase tracking-widest">
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          50% { top: 50%; }
          100% { top: 0; }
        }
      `}</style>
    </div>
  );
};
