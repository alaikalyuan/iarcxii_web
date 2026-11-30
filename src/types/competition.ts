export type EducationLevel =
  | "Semua"
  | "SD"
  | "SMP"
  | "SMA/SMK"
  | "Mahasiswa"
  | "International";

export interface CategoryStage {
  name: string;
  date?: string;
  description: string;
}

export interface CategoryScoring {
  criterion: string;
  weight: string;
  note?: string;
}

export interface CategoryCard {
  id: string;
  name: string;
  level: EducationLevel;
  teamRequirement: string;
  guidebookDocId: string;
  registrationUrl: string;
  /** Form for uploading the paper/proposal, when the category collects one online */
  submissionUrl?: string;
  /** Drive folder of writing materials (logos, templates); must be shared as "Anyone with the link" */
  resourcesUrl?: string;
  /** Google Drive file ID of a tutorial video; the file must be shared as "Anyone with the link" */
  tutorialVideoDriveId?: string;
  /** Web app where this level programs its robot with Blockly */
  blocklyAppUrl?: string;
  fees: {
    batch1: string;
    batch2: string;
    batch3: string;
  };
  highlights: string[];
  stages?: CategoryStage[];
  scoringCriteria?: CategoryScoring[];
}

export interface CompetitionTrack {
  id: string;
  name: string;
  tagline: string;
  description: string;
  hardwareSpecs?: string[];
  softwareSpecs?: string[];
  categories: CategoryCard[];
}

export interface CompetitionDivision {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heroImage?: string;
  levels: EducationLevel[];
  tracks: CompetitionTrack[];
  scoringRubric: { criterion: string; weight: string; note: string }[];
  stages: { name: string; date: string; description: string }[];
}
