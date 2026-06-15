export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_step',
    title: 'First Step',
    description: 'Complete your first chapter',
    icon: '🌱',
    condition: 'doneChapters >= 1',
    rarity: 'common',
  },
  {
    id: 'paper_warrior',
    title: 'Paper Warrior',
    description: 'Attempt your first board paper',
    icon: '📄',
    condition: 'pyqAttempted >= 1',
    rarity: 'common',
  },
  {
    id: 'streak_7',
    title: 'Week Warrior',
    description: 'Maintain a 7-day study streak',
    icon: '🔥',
    condition: 'streak >= 7',
    rarity: 'rare',
  },
  {
    id: 'half_syllabus',
    title: 'Halfway There',
    description: 'Complete 50% of all chapters',
    icon: '⚡',
    condition: 'chapterPercent >= 50',
    rarity: 'rare',
  },
  {
    id: 'formula_master',
    title: 'Formula Master',
    description: 'View all formula sheets',
    icon: '📐',
    condition: 'formulasViewed >= 30',
    rarity: 'common',
  },
  {
    id: 'pyq_hunter',
    title: 'PYQ Hunter',
    description: 'Attempt 10 previous year papers',
    icon: '🏹',
    condition: 'pyqAttempted >= 10',
    rarity: 'rare',
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Score 90%+ on any paper',
    icon: '💎',
    condition: 'maxScore >= 90',
    rarity: 'epic',
  },
  {
    id: 'streak_30',
    title: 'Unstoppable',
    description: 'Maintain a 30-day study streak',
    icon: '👑',
    condition: 'streak >= 30',
    rarity: 'legendary',
  },
  {
    id: 'full_syllabus',
    title: 'Syllabus Champion',
    description: 'Complete all chapters in every subject',
    icon: '🎓',
    condition: 'chapterPercent >= 100',
    rarity: 'legendary',
  },
  {
    id: 'mistake_slayer',
    title: 'Mistake Slayer',
    description: 'Resolve 20 mistakes from your notebook',
    icon: '⚔️',
    condition: 'resolvedMistakes >= 20',
    rarity: 'epic',
  },
];
