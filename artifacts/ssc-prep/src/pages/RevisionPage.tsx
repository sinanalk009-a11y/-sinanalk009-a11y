import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ChevronLeft, CheckCircle2, Circle, BookOpen } from "lucide-react";
import { CONCEPT_FREQUENCY, SubjectConcepts, Concept } from "../data/conceptFrequency";

const STORAGE_KEY = 'ix_revision_v1';

function getRevised(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch { return new Set(); }
}

function saveRevised(ids: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

const PRIORITY_CONFIG = {
  'must-do': { label: 'MUST DO', color: '#EF4444', bg: '#EF444422', border: '#EF444444' },
  'high': { label: 'HIGH', color: '#F59E0B', bg: '#F59E0B22', border: '#F59E0B44' },
  'medium': { label: 'MEDIUM', color: '#10B981', bg: '#10B98122', border: '#10B98144' },
  'low': { label: 'LOW', color: '#6B7280', bg: '#6B728022', border: '#6B728044' },
};

function ConceptRow({ concept, revised, onToggle }: { concept: Concept; revised: boolean; onToggle: () => void }) {
  const p = PRIORITY_CONFIG[concept.priority];
  return (
    <button
      onClick={onToggle}
      className="w-full text-left rounded-xl p-3 flex items-start gap-3 transition-all"
      style={{
        background: revised ? 'rgba(16,185,129,0.08)' : 'var(--surface)',
        border: `1px solid ${revised ? '#10B98133' : 'var(--border)'}`,
        opacity: revised ? 0.7 : 1,
      }}
    >
      <div className="mt-0.5 flex-shrink-0">
        {revised
          ? <CheckCircle2 className="w-5 h-5" style={{ color: '#10B981' }} />
          : <Circle className="w-5 h-5" style={{ color: 'var(--border)' }} />
        }
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="text-sm font-semibold" style={{ color: revised ? 'var(--text-muted)' : 'var(--text)', textDecoration: revised ? 'line-through' : 'none' }}>
            {concept.name}
          </span>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md" style={{ background: p.bg, color: p.color, border: `1px solid ${p.border}` }}>
            {p.label}
          </span>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{concept.description}</p>
        <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
          📅 {concept.years.join(', ')}
          {concept.chapter && <span className="ml-2">Ch. {concept.chapter}</span>}
        </p>
      </div>
    </button>
  );
}

function SubjectSection({ subject, revised, onToggle }: { subject: SubjectConcepts; revised: Set<string>; onToggle: (id: string) => void }) {
  const [expanded, setExpanded] = useState(true);
  const doneCount = subject.concepts.filter(c => revised.has(c.id)).length;
  const total = subject.concepts.length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
      <button
        className="w-full flex items-center gap-3 p-4"
        style={{ background: 'var(--surface)' }}
        onClick={() => setExpanded(e => !e)}
      >
        <span className="text-xl">{subject.icon}</span>
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{subject.name}</span>
            <span className="text-xs font-bold" style={{ color: pct === 100 ? '#10B981' : 'var(--text-muted)' }}>
              {doneCount}/{total}
            </span>
          </div>
          {subject.yearsNote && (
            <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{subject.yearsNote}</p>
          )}
          <div className="h-1.5 rounded-full mt-2 overflow-hidden" style={{ background: 'var(--border)' }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: subject.color }} />
          </div>
        </div>
        <span className="text-lg" style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>›</span>
      </button>

      {expanded && (
        <div className="p-3 space-y-2" style={{ background: 'var(--bg)' }}>
          {subject.concepts.map(c => (
            <ConceptRow
              key={c.id}
              concept={c}
              revised={revised.has(c.id)}
              onToggle={() => onToggle(c.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function RevisionPage() {
  const [revised, setRevised] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<'all' | 'must-do' | 'high' | 'medium' | 'low' | 'remaining'>('all');

  useEffect(() => { setRevised(getRevised()); }, []);

  function handleToggle(id: string) {
    setRevised(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveRevised(next);
      return next;
    });
  }

  const totalConcepts = CONCEPT_FREQUENCY.reduce((a, s) => a + s.concepts.length, 0);
  const totalRevised = revised.size;
  const overallPct = Math.round((totalRevised / totalConcepts) * 100);

  const filteredSubjects = CONCEPT_FREQUENCY.map(s => ({
    ...s,
    concepts: s.concepts.filter(c => {
      if (filter === 'remaining') return !revised.has(c.id);
      if (filter === 'all') return true;
      return c.priority === filter;
    }),
  })).filter(s => s.concepts.length > 0);

  const priorityFilters = [
    { key: 'all', label: 'All', count: totalConcepts },
    { key: 'remaining', label: '⏳ Remaining', count: totalConcepts - totalRevised },
    { key: 'must-do', label: '🔴 Must Do', count: CONCEPT_FREQUENCY.flatMap(s => s.concepts).filter(c => c.priority === 'must-do').length },
    { key: 'high', label: '🟡 High', count: CONCEPT_FREQUENCY.flatMap(s => s.concepts).filter(c => c.priority === 'high').length },
    { key: 'medium', label: '🟢 Medium', count: CONCEPT_FREQUENCY.flatMap(s => s.concepts).filter(c => c.priority === 'medium').length },
    { key: 'low', label: '⚪ Low', count: CONCEPT_FREQUENCY.flatMap(s => s.concepts).filter(c => c.priority === 'low').length },
  ] as const;

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="sticky top-0 z-10 px-4 pt-10 pb-3" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2 mb-3">
          <Link href="/">
            <div className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Home</span>
            </div>
          </Link>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Smart Revision 📋</h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Concepts ranked by SSC exam frequency</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black" style={{ color: 'var(--accent)' }}>{overallPct}%</div>
            <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{totalRevised}/{totalConcepts} done</div>
          </div>
        </div>

        <div className="h-2 rounded-full mt-2 overflow-hidden" style={{ background: 'var(--border)' }}>
          <div className="h-full rounded-full transition-all" style={{ width: `${overallPct}%`, background: 'var(--accent)' }} />
        </div>

        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
          {priorityFilters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap"
              style={{
                background: filter === f.key ? 'var(--accent)' : 'var(--surface)',
                color: filter === f.key ? 'var(--accent-fg)' : 'var(--text-muted)',
                border: `1px solid ${filter === f.key ? 'var(--accent)' : 'var(--border)'}`,
              }}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-3 pb-8">
        {filteredSubjects.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>
              {filter === 'remaining' ? '🎉 All concepts revised!' : 'No concepts found'}
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              {filter === 'remaining' ? 'You\'re well prepared!' : 'Try a different filter'}
            </p>
          </div>
        ) : (
          filteredSubjects.map(s => (
            <SubjectSection
              key={s.key}
              subject={s}
              revised={revised}
              onToggle={handleToggle}
            />
          ))
        )}
      </div>
    </div>
  );
}
