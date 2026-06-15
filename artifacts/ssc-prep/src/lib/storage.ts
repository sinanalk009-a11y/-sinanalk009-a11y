export const STORAGE_KEYS = {
  ONBOARDING: 'ssc_onboarding_complete',
  PROFILE: 'ssc_profile',
  THEME: 'ssc_theme',
  CHAPTERS: 'ssc_chapters',
  SCORES: 'ssc_scores',
  MISTAKES: 'ssc_mistakes',
  STREAKS: 'ssc_streaks',
  ACHIEVEMENTS: 'ssc_achievements',
  REVISION_LOG: 'ssc_revision_log',
  PYQ_PROGRESS: 'ssc_pyq_progress',
  LAST_ACTIVE: 'ssc_last_active',
  TEST_HISTORY: 'ssc_test_history',
  FOCUS_SESSIONS: 'ssc_focus_sessions',
  DAILY_GOALS: 'ssc_daily_goals',
} as const;

export interface Profile {
  name: string;
  target: number;
  examDate: string;
  mediumOfStudy: 'english' | 'marathi' | 'semi-english';
  weakSubjects: string[];
  createdAt: string;
}

export interface ChapterProgress {
  [subjectKey: string]: {
    [chapterIndex: number]: {
      done: boolean;
      revised: boolean;
      revisedAt?: string;
      notes?: string;
    };
  };
}

export interface ScoreEntry {
  paperId: string;
  subject: string;
  year: string;
  score: number;
  maxMarks: number;
  takenAt: string;
  timeTaken?: number;
}

export interface MistakeEntry {
  id: string;
  subject: string;
  topic: string;
  question: string;
  myAnswer: string;
  correctAnswer: string;
  addedAt: string;
  resolved: boolean;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string;
  studyDates: string[];
}

export interface AchievementEntry {
  id: string;
  unlockedAt: string;
}

export interface TestHistoryEntry {
  id: string;
  paperId: string;
  subject: string;
  year: string;
  score: number;
  maxMarks: number;
  percentage: number;
  answers: Record<string, string>;
  takenAt: string;
  timeTaken: number;
}

export interface PyqProgress {
  [paperId: string]: {
    attempted: boolean;
    score?: number;
    completedAt?: string;
  };
}

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}

export const storage = {
  getProfile: (): Profile | null => safeGet(STORAGE_KEYS.PROFILE, null),
  setProfile: (p: Profile) => safeSet(STORAGE_KEYS.PROFILE, p),

  isOnboarded: (): boolean => safeGet(STORAGE_KEYS.ONBOARDING, false),
  setOnboarded: () => safeSet(STORAGE_KEYS.ONBOARDING, true),

  getTheme: (): string => safeGet(STORAGE_KEYS.THEME, 'midnight'),
  setTheme: (t: string) => safeSet(STORAGE_KEYS.THEME, t),

  getChapters: (): ChapterProgress => safeGet(STORAGE_KEYS.CHAPTERS, {}),
  setChapters: (c: ChapterProgress) => safeSet(STORAGE_KEYS.CHAPTERS, c),
  updateChapter: (subject: string, idx: number, data: Partial<{ done: boolean; revised: boolean; revisedAt: string; notes: string }>) => {
    const all = storage.getChapters();
    if (!all[subject]) all[subject] = {};
    all[subject][idx] = { ...all[subject][idx], ...data };
    safeSet(STORAGE_KEYS.CHAPTERS, all);
  },

  getScores: (): ScoreEntry[] => safeGet(STORAGE_KEYS.SCORES, []),
  addScore: (s: ScoreEntry) => {
    const all = storage.getScores();
    all.push(s);
    safeSet(STORAGE_KEYS.SCORES, all);
  },

  getMistakes: (): MistakeEntry[] => safeGet(STORAGE_KEYS.MISTAKES, []),
  addMistake: (m: MistakeEntry) => {
    const all = storage.getMistakes();
    all.push(m);
    safeSet(STORAGE_KEYS.MISTAKES, all);
  },
  resolveMistake: (id: string) => {
    const all = storage.getMistakes().map(m => m.id === id ? { ...m, resolved: true } : m);
    safeSet(STORAGE_KEYS.MISTAKES, all);
  },
  deleteMistake: (id: string) => {
    const all = storage.getMistakes().filter(m => m.id !== id);
    safeSet(STORAGE_KEYS.MISTAKES, all);
  },

  getStreak: (): StreakData => safeGet(STORAGE_KEYS.STREAKS, {
    currentStreak: 0, longestStreak: 0, lastStudyDate: '', studyDates: []
  }),
  recordStudyDay: () => {
    const today = new Date().toISOString().split('T')[0];
    const s = storage.getStreak();
    if (s.studyDates.includes(today)) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const newStreak = s.lastStudyDate === yesterday ? s.currentStreak + 1 : 1;
    const updated: StreakData = {
      currentStreak: newStreak,
      longestStreak: Math.max(s.longestStreak, newStreak),
      lastStudyDate: today,
      studyDates: [...s.studyDates, today],
    };
    safeSet(STORAGE_KEYS.STREAKS, updated);
  },

  getAchievements: (): AchievementEntry[] => safeGet(STORAGE_KEYS.ACHIEVEMENTS, []),
  unlockAchievement: (id: string) => {
    const all = storage.getAchievements();
    if (all.find(a => a.id === id)) return;
    all.push({ id, unlockedAt: new Date().toISOString() });
    safeSet(STORAGE_KEYS.ACHIEVEMENTS, all);
  },

  getTestHistory: (): TestHistoryEntry[] => safeGet(STORAGE_KEYS.TEST_HISTORY, []),
  addTestHistory: (t: TestHistoryEntry) => {
    const all = storage.getTestHistory();
    all.push(t);
    safeSet(STORAGE_KEYS.TEST_HISTORY, all);
  },

  getPyqProgress: (): PyqProgress => safeGet(STORAGE_KEYS.PYQ_PROGRESS, {}),
  markPyqAttempted: (paperId: string, score?: number) => {
    const all = storage.getPyqProgress();
    all[paperId] = { attempted: true, score, completedAt: new Date().toISOString() };
    safeSet(STORAGE_KEYS.PYQ_PROGRESS, all);
  },

  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  },
};
