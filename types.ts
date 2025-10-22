export enum PerformanceCategory {
  Physical = 'Physical',
  Relationship = 'Relationship',
  Discipline = 'Discipline',
  Mental = 'Mental',
  Intellect = 'Intellect',
  Ambition = 'Ambition',
}

export interface CategoryConfig {
  name: PerformanceCategory;
  color: string;
  shadowColor: string;
}

export interface PerformanceData {
  [PerformanceCategory.Physical]: number;
  [PerformanceCategory.Relationship]: number;
  [PerformanceCategory.Discipline]: number;
  [PerformanceCategory.Mental]: number;
  [PerformanceCategory.Intellect]: number;
  [PerformanceCategory.Ambition]: number;
  date: string;
  timestamp?: any; // For Firestore server timestamps
}