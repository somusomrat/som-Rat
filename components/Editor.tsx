
import React from 'react';

interface EditorProps {
  isOpen: boolean;
  config: any;
  setConfig: (c: any) => void;
  projects: any[];
  setProjects: (p: any[]) => void;
}

export const Editor: React.FC<EditorProps> = ({ isOpen, config, setConfig, projects, setProjects }) => {
  if (!isOpen) return null;

  const handleConfigChange = (section: string, field: string, value: any) => {
    setConfig({
      ...config,
      [section]: {
        ...config[section],
        [field]: value
      }
    });
  };

  const handleProjectChange = (index: number, field: string, value: string) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    setProjects(updated);
  };

  const copyToClipboard = () => {
    const fullConfig = { config, projects };
    navigator.clipboard.writeText(JSON.stringify(fullConfig, null, 2));
    alert('Configuration copied to clipboard!');
  };

  const resetDefaults = () => {
    if (confirm('Reset all changes to defaults?')) {
      localStorage.removeItem('cybercube_config');
      localStorage.removeItem('cybercube_projects');
      window.location.reload();
    }
  };

  return (
    <div className="fixed top-0 right-0 w-96 h-full bg-slate-950/95 border-l border-cyan-500/20 z-[90] p-8 overflow-y-auto backdrop-blur-xl shadow-2xl animate-in slide-in-from-right duration-500">
      <div className="mb-8 mt-12">
        <h2 className="text-xl font-orbitron font-bold text-cyan-400 mb-1">SYSTEM CONFIG</h2>
        <p className="text-[10px] text-slate-500 tracking-[0.3em] uppercase">Live Neural Editor</p>
      </div>

      {/* Identity Section */}
      <div className="space-y-4 mb-8">
        <SectionTitle title="Identity Slots" />
        <Input label="Site Name" value={config.IDENTITY.NAME} onChange={(v) => handleConfigChange('IDENTITY', 'NAME', v)} />
        <Input label="Surname" value={config.IDENTITY.SURNAME} onChange={(v) => handleConfigChange('IDENTITY', 'SURNAME', v)} />
        <Input label="Avatar URL (Image Slot)" value={config.IDENTITY.AVATAR_URL} onChange={(v) => handleConfigChange('IDENTITY', 'AVATAR_URL', v)} />
        <Input label="Coordinates" value={config.IDENTITY.COORDINATES} onChange={(v) => handleConfigChange('IDENTITY', 'COORDINATES', v)} />
      </div>

      {/* Hero Section */}
      <div className="space-y-4 mb-8">
        <SectionTitle title="Hero Content" />
        <Input label="Title Top" value={config.HERO.TITLE_TOP} onChange={(v) => handleConfigChange('HERO', 'TITLE_TOP', v)} />
        <Input label="Title Bottom" value={config.HERO.TITLE_BOTTOM} onChange={(v) => handleConfigChange('HERO', 'TITLE_BOTTOM', v)} />
        <Textarea label="Subtext" value={config.HERO.SUBTEXT} onChange={(v) => handleConfigChange('HERO', 'SUBTEXT', v)} />
      </div>

      {/* Projects Section */}
      <div className="space-y-6 mb-8">
        <SectionTitle title="Project Slots" />
        {projects.map((proj, idx) => (
          <div key={idx} className="p-4 bg-slate-900/50 border border-slate-800 rounded">
            <p className="text-[10px] text-cyan-700 mb-2 uppercase tracking-widest">Project 0{idx + 1}</p>
            <Input label="Title" value={proj.title} onChange={(v) => handleProjectChange(idx, 'title', v)} />
            <Input label="Image URL (Slot {idx + 1})" value={proj.image} onChange={(v) => handleProjectChange(idx, 'image', v)} />
            <Textarea label="Description" value={proj.description} onChange={(v) => handleProjectChange(idx, 'description', v)} />
          </div>
        ))}
      </div>

      {/* About Section */}
      <div className="space-y-4 mb-8">
        <SectionTitle title="Core Specs" />
        <Input label="Core Title" value={config.ABOUT.TITLE} onChange={(v) => handleConfigChange('ABOUT', 'TITLE', v)} />
        <Textarea label="Core Description" value={config.ABOUT.DESCRIPTION} onChange={(v) => handleConfigChange('ABOUT', 'DESCRIPTION', v)} />
      </div>

      {/* Actions */}
      <div className="pt-8 border-t border-slate-800 space-y-4 pb-12">
        <button 
          onClick={copyToClipboard}
          className="w-full bg-cyan-500 text-slate-950 font-bold py-3 text-xs uppercase tracking-widest hover:bg-white transition-all"
        >
          Export JSON Config
        </button>
        <button 
          onClick={resetDefaults}
          className="w-full border border-red-500/50 text-red-400 font-bold py-3 text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
        >
          Reset to Factory
        </button>
      </div>
    </div>
  );
};

const SectionTitle = ({ title }: { title: string }) => (
  <h3 className="text-xs font-orbitron text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
    <span className="w-4 h-[1px] bg-slate-800"></span> {title}
  </h3>
);

const Input = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] text-slate-600 uppercase tracking-widest pl-1">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="bg-slate-900 border border-slate-800 p-2 text-xs text-white outline-none focus:border-cyan-500/50 transition-all rounded"
    />
  </div>
);

const Textarea = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] text-slate-600 uppercase tracking-widest pl-1">{label}</label>
    <textarea 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      className="bg-slate-900 border border-slate-800 p-2 text-xs text-white outline-none focus:border-cyan-500/50 transition-all rounded resize-none"
    />
  </div>
);
