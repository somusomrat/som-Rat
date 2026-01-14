
export enum Section {
  HOME = 'HOME',
  PORTFOLIO = 'PORTFOLIO',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT'
}

export interface ProjectData {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface CubePieceProps {
  index: number;
  position: [number, number, number];
  section: Section;
}
