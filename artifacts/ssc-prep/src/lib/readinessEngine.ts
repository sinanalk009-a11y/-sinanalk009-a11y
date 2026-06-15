import { storage } from './storage';
import { SUBJECTS } from '../data/syllabusData';

export interface ReadinessBreakdown {
  overall: number;
  chaptersCompleted: number;
  revisionConsistency: number;
  testAccuracy: number;
  subjectCoverage: number;
  pyqCompletion: number;
  subjectScores: Record<string, number>;
}

export function computeReadiness(): ReadinessBreakdown {
  const chapters = storage.getChapters();
  const scores = storage.getScores();
  const pyq = storage.getPyqProgress();
  const streak = storage.getStreak();

  // Factor 1: chapters_completed (0.25)
  let totalChapters = 0;
  let doneChapters = 0;
  SUBJECTS.forEach(s => {
    totalChapters += s.chapters.length;
    const subChapters = chapters[s.key] || {};
    Object.values(subChapters).forEach(c => {
      if (c.done) doneChapters++;
    });
  });
  const chaptersCompleted = totalChapters > 0 ? (doneChapters / totalChapters) * 100 : 0;

  // Factor 2: revision_consistency (0.20) — based on streak + revised chapters
  let revisedCount = 0;
  SUBJECTS.forEach(s => {
    const subChapters = chapters[s.key] || {};
    Object.values(subChapters).forEach(c => {
      if (c.revised) revisedCount++;
    });
  });
  const revisionRate = totalChapters > 0 ? (revisedCount / totalChapters) * 100 : 0;
  const streakScore = Math.min(streak.currentStreak * 5, 50);
  const revisionConsistency = Math.min((revisionRate * 0.5 + streakScore), 100);

  // Factor 3: test_accuracy (0.30)
  let testAccuracy = 0;
  if (scores.length > 0) {
    const recentScores = scores.slice(-20);
    const totalPct = recentScores.reduce((acc, s) => acc + (s.score / s.maxMarks) * 100, 0);
    testAccuracy = totalPct / recentScores.length;
  }

  // Factor 4: subject_coverage (0.15) — how many subjects have ≥1 chapter done
  const coveredSubjects = SUBJECTS.filter(s => {
    const sub = chapters[s.key] || {};
    return Object.values(sub).some(c => c.done);
  }).length;
  const subjectCoverage = SUBJECTS.length > 0 ? (coveredSubjects / SUBJECTS.length) * 100 : 0;

  // Factor 5: pyq_completion (0.10)
  const attempted = Object.values(pyq).filter(p => p.attempted).length;
  const pyqCompletion = Math.min((attempted / 47) * 100, 100);

  const overall = Math.round(
    chaptersCompleted * 0.25 +
    revisionConsistency * 0.20 +
    testAccuracy * 0.30 +
    subjectCoverage * 0.15 +
    pyqCompletion * 0.10
  );

  // Per-subject scores
  const subjectScores: Record<string, number> = {};
  SUBJECTS.forEach(s => {
    const sub = chapters[s.key] || {};
    const total = s.chapters.length;
    if (total === 0) { subjectScores[s.key] = 0; return; }
    const done = Object.values(sub).filter(c => c.done).length;
    const subjectScores_scores = scores.filter(sc => sc.subject === s.key);
    const subAccuracy = subjectScores_scores.length > 0
      ? subjectScores_scores.reduce((a, sc) => a + (sc.score / sc.maxMarks) * 100, 0) / subjectScores_scores.length
      : 0;
    subjectScores[s.key] = Math.round((done / total) * 60 + subAccuracy * 0.4);
  });

  return {
    overall: Math.min(overall, 100),
    chaptersCompleted: Math.round(chaptersCompleted),
    revisionConsistency: Math.round(revisionConsistency),
    testAccuracy: Math.round(testAccuracy),
    subjectCoverage: Math.round(subjectCoverage),
    pyqCompletion: Math.round(pyqCompletion),
    subjectScores,
  };
}

export function getReadinessLabel(score: number): { label: string; color: string } {
  if (score >= 85) return { label: 'Exam Ready! 🎉', color: '#10B981' };
  if (score >= 70) return { label: 'Almost There! 💪', color: '#6366F1' };
  if (score >= 50) return { label: 'Good Progress 📚', color: '#F59E0B' };
  if (score >= 30) return { label: 'Keep Going 🔥', color: '#F97316' };
  return { label: 'Just Starting 🌱', color: '#64748B' };
}

export function getDaysUntilExam(): number {
  const profile = storage.getProfile();
  if (!profile?.examDate) return 60;
  const exam = new Date(profile.examDate);
  const now = new Date();
  const diff = Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

export function predictedScore(overall: number, target: number): number {
  const profile = storage.getProfile();
  const t = profile?.target ?? target;
  return Math.round(t * (overall / 100));
}
