import type { CategoryConfig, PerformanceData } from './types';
import { PerformanceCategory } from './types';

export const CATEGORIES: CategoryConfig[] = [
  { name: PerformanceCategory.Physical, color: 'text-neon-green', shadowColor: 'shadow-[0_0_10px_#39FF14]' },
  { name: PerformanceCategory.Relationship, color: 'text-neon-blue', shadowColor: 'shadow-[0_0_10px_#1F51FF]' },
  { name: PerformanceCategory.Discipline, color: 'text-neon-red', shadowColor: 'shadow-[0_0_10px_#FF3131]' },
  { name: PerformanceCategory.Mental, color: 'text-neon-yellow', shadowColor: 'shadow-[0_0_10px_#FFFF33]' },
  { name: PerformanceCategory.Intellect, color: 'text-neon-orange', shadowColor: 'shadow-[0_0_10px_#FF7D40]' },
  { name: PerformanceCategory.Ambition, color: 'text-neon-purple', shadowColor: 'shadow-[0_0_10px_#BC13FE]' },
];

export const INITIAL_PERFORMANCE_DATA: PerformanceData = {
  [PerformanceCategory.Physical]: 0,
  [PerformanceCategory.Relationship]: 0,
  [PerformanceCategory.Discipline]: 0,
  [PerformanceCategory.Mental]: 0,
  [PerformanceCategory.Intellect]: 0,
  [PerformanceCategory.Ambition]: 0,
  date: new Date().toISOString().split('T')[0],
};

export const MOCK_HISTORY: PerformanceData[] = [];
