
import { Section, ProjectData } from './types';

export const COLORS = {
  CYAN: '#00f3ff',
  BLUE_DEEP: '#1e3a8a',
  BLUE_GLOW: '#3b82f6',
  DARK_BG: '#020617',
  CORE_GLOW: '#ffffff'
};

/**
 * EDITABLE PORTFOLIO CONFIGURATION
 * Change these values to personalize your site.
 */
export const PORTFOLIO_CONFIG = {
  IDENTITY: {
    NAME: "CYBER",
    SURNAME: "CUBE",
    VERSION: "v4.2.0",
    AVATAR_URL: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
    COORDINATES: "45.32 // -122.98",
    SOCIALS: [
      { label: "Twitter", url: "#" },
      { label: "Github", url: "#" },
      { label: "LinkedIn", url: "#" }
    ]
  },
  HERO: {
    TITLE_TOP: "VOID",
    TITLE_BOTTOM: "INITIATED",
    SUBTEXT: "Creative Technologist & Architect of digital voids. Specialized in high-performance WebGL experiences and modular system design."
  },
  ABOUT: {
    TITLE: "THE CORE",
    DESCRIPTION: "At the center of the Cube lies the singularity—a unified engine capable of rendering complex realities in real-time. My work focuses on the intersection of human-centric design and machine efficiency.",
    SKILLS: [
      "Procedural Mesh Generation",
      "Quantum Rendering Pipelines",
      "Neural Interface Design",
      "React & Three.js Expertise"
    ],
    STATS: [
      { label: "Security", value: "MAX" },
      { label: "Uptime", value: "99.9%" },
      { label: "Origin", value: "Human" }
    ]
  },
  CONTACT: {
    TITLE: "Establish Link",
    SUBTITLE: "Ready for Signal Transfer",
    PHONE: "+1 (000) CYBER-CORE",
    EMAIL: "nexus@yourdomain.io",
    FORM_PLACEHOLDERS: {
      IDENTITY: "FREQUENCY ID (Your Name)",
      MESSAGE: "MESSAGE BURST (How can I help?)"
    },
    BUTTON_TEXT: "Execute Transfer"
  }
};

export const PROJECTS: ProjectData[] = [
  { 
    id: 1, 
    title: 'NEURAL NET', 
    description: 'A deep learning visualization engine built with custom shaders.', 
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000' 
  },
  { 
    id: 2, 
    title: 'CYBER CITY', 
    description: 'Procedural neon metropolis with real-time day/night cycles.', 
    image: 'https://images.unsplash.com/photo-1614850523296-e8c041de43a8?auto=format&fit=crop&q=80&w=1000' 
  },
  { 
    id: 3, 
    title: 'VOID ENGINE', 
    description: 'Custom WebGL rendering pipeline for mobile-first 3D apps.', 
    image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=1000' 
  },
  { 
    id: 4, 
    title: 'DATA PULSE', 
    description: 'High-frequency trading dashboard with low-latency visualizations.', 
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000' 
  }
];

export const CUBE_DIMENSION = 3; // 3x3x3
export const SPACING = 1.2;
