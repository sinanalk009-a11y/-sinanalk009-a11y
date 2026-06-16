import { useMemo } from "react";
import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";
import { CONCEPT_FREQUENCY } from "../data/conceptFrequency";
import { SUBJECTS } from "../data/syllabusData";
import { storage } from "../lib/storage";

interface WeakTopic {
  conceptId: string;
  conceptName: string;
  subjectName: string;
  subjectIcon: string;
  subjectKey: string;
  priority: string;
  reason: string;
}

function computeWeakTopics(): WeakTopic[] {
  const revised: string[] = JSON.parse(localStorage.getItem('ix_revision_v1') || '[]');
  const scores = storage.getScores();

  // Compute average score per subject
  const subjectScores: Record<string, number[]> = {};
  for (const s of scores) {
    const pct = s.maxMarks > 0 ? (s.score / s.maxMarks) * 100 : 0;
    if (!subjectScores[s.subject]) subjectScores[s.subject] = [];
    subjectScores[s.subject].push(pct);
  }
  const subjectAvg: Record<string, number> = {};
  for (const [key, arr] of Object.entries(subjectScores)) {
    subjectAvg[key] = arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  const candidates: WeakTopic[] = [];

  for (const sc of CONCEPT_FREQUENCY) {
    const subjectMeta = SUBJECTS.find(s => s.key === sc.key);
    const avgScore = subjectAvg[sc.key] ?? null;

    for (const concept of sc.concepts) {
      if (revised.includes(concept.id)) continue; // already revised
      if (concept.priority !== 'must-do' && concept.priority !== 'high') continue;

      let score = 0;
      // Priority weight
      if (concept.priority === 'must-do') score += 40;
      else if (concept.priority === 'high') score += 25;

      // Frequency weight (more recent = higher risk)
      const recentYears = concept.years.filter(y => y >= 2022).length;
      score += recentYears * 8;

      // Low subject score = higher risk
      if (avgScore !== null && avgScore < 50) score += 20;
      else if (avgScore !== null && avgScore < 70) score += 10;

      let reason = '';
      if (concept.priority === 'must-do') reason = 'Appeared in every exam';
      else reason = `Appeared ${concept.years.length}× since ${Math.min(...concept.years)}`;
      if (avgScore !== null && avgScore < 60) reason += ` • Low subject score (${Math.round(avgScore)}%)`;

      candidates.push({
        conceptId: concept.id,
        conceptName: concept.name,
        subjectName: sc.name,
        subjectIcon: subjectMeta?.icon ?? '📚',
        subjectKey: sc.key,
        priority: concept.priority,
        reason,
        // score stored for sorting
        _score: score,
      } as WeakTopic & { _score: number });
    }
  }

  candidates.sort((a, b) => (b as any)._score - (a as any)._score);
  return candidates.slice(0, 3);
}

export default function WeakTopicsAlert() {
  const topics = useMemo(() => computeWeakTopics(), []);

  if (topics.length === 0) return null;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <div className="px-4 py-3 flex items-center gap-2" style={{ background: 'rgba(239,68,68,0.08)', borderBottom: '1px solid var(--border)' }}>
        <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: '#F87171' }} />
        <h2 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Weak Topics This Week</h2>
        <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: '#F8717122', color: '#F87171' }}>
          Focus here
        </span>
      </div>
      <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
        {topics.map((t, i) => (
          <Link key={t.conceptId} href="/revision">
            <div className="px-4 py-3 flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5" style={{
                background: i === 0 ? '#F8717122' : i === 1 ? '#FB923C22' : '#FBBF2422',
                color: i === 0 ? '#F87171' : i === 1 ? '#FB923C' : '#FBBF24',
              }}>
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-sm">{t.subjectIcon}</span>
                  <p className="text-xs font-semibold truncate" style={{ color: 'var(--text)' }}>{t.conceptName}</p>
                </div>
                <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{t.reason}</p>
              </div>
              <span className="flex-shrink-0 text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase" style={{
                background: t.priority === 'must-do' ? '#F8717122' : '#FB923C22',
                color: t.priority === 'must-do' ? '#F87171' : '#FB923C',
              }}>
                {t.priority === 'must-do' ? 'must do' : 'high'}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="px-4 py-2.5 text-center" style={{ borderTop: '1px solid var(--border)' }}>
        <Link href="/revision">
          <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>Open Smart Revision →</span>
        </Link>
      </div>
    </div>
  );
}
