import { useState } from "react";
import { Link } from "wouter";
import { storage } from "../lib/storage";
import { ALL_BOARD_PAPERS } from "../data/allPapers";
import { PREDICTED_PAPERS_2026, Paper } from "../data/predictedPapers";
import { SUBJECTS } from "../data/syllabusData";
import { Search, ChevronRight, CheckCircle2 } from "lucide-react";

type FilterType = 'all' | 'board' | 'predicted';

const ALL_PAPERS: Paper[] = [
  ...ALL_BOARD_PAPERS.map(p => ({ ...p, type: 'board' as const, isPredicted: false as const })),
  ...PREDICTED_PAPERS_2026,
];

function getEraInfo(p: Paper): { tag: string; color: string; note: string } | null {
  if (p.isPredicted) return null;
  const yr = parseInt(p.year);
  if (yr <= 2019) return { tag: '🏛️ Old Era', color: '#8B5CF6', note: '100-mark paper · no internal assessment' };
  if (yr >= 2020 && yr <= 2022) return { tag: '⚠️ COVID Era', color: '#F59E0B', note: '25% syllabus reduction applied' };
  return null;
}

export default function PapersTab() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterYear, setFilterYear] = useState("all");

  const pyqProgress = storage.getPyqProgress();

  const years = Array.from(new Set(ALL_PAPERS.map(p => p.year))).sort((a, b) => b.localeCompare(a));

  const filtered = ALL_PAPERS.filter(p => {
    if (filterType === 'board' && p.isPredicted) return false;
    if (filterType === 'predicted' && !p.isPredicted) return false;
    if (filterSubject !== 'all' && p.subjectKey !== filterSubject) return false;
    if (filterYear !== 'all' && p.year !== filterYear) return false;
    if (search) {
      const q = search.toLowerCase();
      return p.subject.toLowerCase().includes(q) || p.year.includes(q);
    }
    return true;
  });

  const attempted = Object.values(pyqProgress).filter(p => p.attempted).length;

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="px-5 pt-10 pb-3">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Papers 📄</h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{attempted}/{ALL_PAPERS.length} attempted · 2019–2025 board + 2026 predicted</p>
      </div>

      <div className="px-5 mb-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <Search className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by subject or year..."
            className="flex-1 bg-transparent text-sm outline-none" style={{ color: 'var(--text)' }} />
        </div>
      </div>

      <div className="flex gap-2 px-5 mb-3 overflow-x-auto scrollbar-hide pb-1">
        {(['all', 'board', 'predicted'] as FilterType[]).map(f => (
          <button key={f} onClick={() => setFilterType(f)}
            className="px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap"
            style={{ background: filterType === f ? 'var(--accent)' : 'var(--surface)', color: filterType === f ? 'var(--accent-fg)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
            {f === 'all' ? 'All' : f === 'board' ? '📋 Board' : '🤖 Predicted'}
          </button>
        ))}
        <div className="w-px h-5 self-center flex-shrink-0" style={{ background: 'var(--border)' }} />
        <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)}
          className="px-3 py-1 rounded-full text-xs font-medium outline-none"
          style={{ background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' }}>
          <option value="all">All Subjects</option>
          {SUBJECTS.map(s => <option key={s.key} value={s.key}>{s.name}</option>)}
        </select>
        <select value={filterYear} onChange={e => setFilterYear(e.target.value)}
          className="px-3 py-1 rounded-full text-xs font-medium outline-none"
          style={{ background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' }}>
          <option value="all">All Years</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <div className="px-4 space-y-2 pb-6">
        <p className="text-xs px-1 mb-3" style={{ color: 'var(--text-muted)' }}>{filtered.length} papers</p>
        {filtered.map(p => {
          const done = pyqProgress[p.id]?.attempted;
          const score = pyqProgress[p.id]?.score;
          const subject = SUBJECTS.find(s => s.key === p.subjectKey);
          const era = getEraInfo(p);
          const isOutdated = !!(p as any).outdatedWarning;
          return (
            <Link key={p.id} href={`/paper/${p.id}`}>
              <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: 'var(--surface)', border: `1px solid ${era ? era.color + '44' : 'var(--border)'}` }}>
                <div className="text-xl flex-shrink-0">{subject?.icon || '📄'}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                    <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{p.subject}</span>
                    {p.isPredicted && !isOutdated && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold" style={{ background: '#6366F122', color: '#6366F1' }}>2026 PREDICTED</span>
                    )}
                    {isOutdated && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold" style={{ background: '#F59E0B22', color: '#F59E0B' }}>OUTDATED</span>
                    )}
                    {era && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md font-bold" style={{ background: era.color + '22', color: era.color }}>{era.tag}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.isPredicted ? '★ Predicted' : '📋 Board'} {p.year}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.totalMarks} marks</span>
                    {era && <span className="text-[10px]" style={{ color: era.color }}>{era.note}</span>}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  {done ? (
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" style={{ color: '#10B981' }} />
                      {score !== undefined && <span className="text-xs font-bold" style={{ color: '#10B981' }}>{score}%</span>}
                    </div>
                  ) : (
                    <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  )}
                </div>
              </div>
            </Link>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
            <p className="text-2xl mb-2">🔍</p>
            <p className="text-sm">No papers match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
