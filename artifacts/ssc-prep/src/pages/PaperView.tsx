import { useState, useEffect, useRef } from "react";
import { useRoute, Link } from "wouter";
import { storage } from "../lib/storage";
import { ALL_BOARD_PAPERS } from "../data/allPapers";
import { PREDICTED_PAPERS_2026 } from "../data/predictedPapers";
import { ChevronLeft, Download, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const ALL_PAPERS = [
  ...ALL_BOARD_PAPERS.map(p => ({ ...p, type: 'board' as const, isPredicted: false as const })),
  ...PREDICTED_PAPERS_2026,
];

type AnyPaper = typeof ALL_PAPERS[0];

function Timer({ seconds, running }: { seconds: number; running: boolean }) {
  const [elapsed, setElapsed] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else if (ref.current) clearInterval(ref.current);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [running]);
  const total = seconds - elapsed;
  const mm = Math.floor(Math.max(0, total) / 60).toString().padStart(2, '0');
  const ss = Math.max(0, total % 60).toString().padStart(2, '0');
  const pct = Math.max(0, (total / seconds) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-8 h-8">
        <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="var(--border)" strokeWidth="3" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={pct < 20 ? '#F43F5E' : 'var(--accent)'} strokeWidth="3"
            strokeDasharray={`${pct * 0.942} 94.2`} strokeLinecap="round" style={{ transition: 'stroke-dasharray 1s linear' }} />
        </svg>
        <Clock className="absolute inset-0 m-auto w-3.5 h-3.5" style={{ color: pct < 20 ? '#F43F5E' : 'var(--accent)' }} />
      </div>
      <span className="text-sm font-mono font-bold" style={{ color: pct < 20 ? '#F43F5E' : 'var(--text)' }}>{mm}:{ss}</span>
    </div>
  );
}

function PaperContent({ paper }: { paper: AnyPaper }) {
  const [mode, setMode] = useState<'view' | 'exam'>('view');
  const [timerRunning, setTimerRunning] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [scoreInput, setScoreInput] = useState("");
  const [showScoreEntry, setShowScoreEntry] = useState(false);

  const pyqProg = storage.getPyqProgress();
  const savedProgress = pyqProg[paper.id];
  const isRtl = paper.rtl ?? false;
  const durationSeconds = paper.duration.includes('2 ') ? 120 * 60 : 180 * 60;
  const alreadyAttempted = savedProgress?.attempted || attempted;
  const savedScore = savedProgress?.score ?? score;

  function handleDownloadPDF() {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    const title = `${paper.subject} — ${paper.year} ${paper.isPredicted ? 'Predicted' : 'Board'} Paper`;
    printWindow.document.write(`<!DOCTYPE html><html><head>
      <title>${title}</title>
      <style>
        body { font-family: Arial, sans-serif; font-size: 11pt; margin: 20mm; color: #000; }
        h2 { text-align: center; font-size: 13pt; margin-bottom: 4px; }
        h3 { text-align: center; font-size: 12pt; margin-bottom: 2px; }
        p.meta { text-align: center; font-size: 10pt; color: #555; margin-bottom: 10px; }
        hr { margin-bottom: 12px; }
        pre { white-space: pre-wrap; font-family: inherit; font-size: 10pt; line-height: 1.7; }
        footer { text-align: center; font-size: 8pt; color: #999; margin-top: 20px; }
        @media print { button { display: none; } }
      </style>
    </head><body>
      <h2>MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION</h2>
      <h3>${paper.isPredicted ? `PREDICTED BOARD QUESTION PAPER — ${paper.year}` : `BOARD QUESTION PAPER: MARCH ${paper.year}`}</h3>
      <h3>${paper.subject.toUpperCase()}</h3>
      <p class="meta">Time: ${paper.duration} &nbsp;&nbsp; Max. Marks: ${paper.totalMarks}</p>
      <hr/>
      <pre>${paper.fullText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
      <footer>SSC Prep — Generated for Board Exam Preparation</footer>
    </body></html>`);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 500);
  }

  function handleMarkAttempted() {
    const s = score !== null ? score : undefined;
    storage.markPyqAttempted(paper.id, s);
    setAttempted(true);
    setShowScoreEntry(false);
  }

  function handleScoreSubmit() {
    const val = parseInt(scoreInput);
    if (!isNaN(val) && val >= 0 && val <= paper.totalMarks) {
      setScore(Math.round((val / paper.totalMarks) * 100));
    }
    handleMarkAttempted();
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="sticky top-0 z-10 px-4 pt-10 pb-3" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between mb-3">
          <Link href="/papers">
            <div className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Papers</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            {mode === 'exam' && <Timer seconds={durationSeconds} running={timerRunning} />}
            <button onClick={handleDownloadPDF} className="w-8 h-8 flex items-center justify-center rounded-full" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <Download className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{paper.subject}</h1>
            {paper.isPredicted && (
              <span className="text-[10px] px-2 py-0.5 rounded-md font-bold" style={{ background: '#6366F133', color: '#6366F1' }}>⭐ PREDICTED 2026</span>
            )}
            {!paper.currentSyllabus && (
              <span className="text-[10px] px-2 py-0.5 rounded-md" style={{ background: '#F59E0B22', color: '#F59E0B' }}>Different Syllabus Era</span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>📅 {paper.year}</span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>⏱ {paper.duration}</span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{paper.totalMarks} marks</span>
            {alreadyAttempted && <span className="text-xs font-medium" style={{ color: '#10B981' }}>✓ Done{savedScore ? ` ${savedScore}%` : ''}</span>}
          </div>
        </div>

        {/* Mode & Actions */}
        <div className="flex items-center gap-2 mt-3">
          <button onClick={() => setMode('view')} className="flex-1 py-2 rounded-xl text-xs font-medium" style={{ background: mode === 'view' ? 'var(--accent)' : 'var(--surface)', color: mode === 'view' ? 'var(--accent-fg)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
            📖 Read
          </button>
          <button onClick={() => { setMode('exam'); setTimerRunning(true); }} className="flex-1 py-2 rounded-xl text-xs font-medium" style={{ background: mode === 'exam' ? 'var(--accent)' : 'var(--surface)', color: mode === 'exam' ? 'var(--accent-fg)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
            ⏱ Exam Mode
          </button>
          {!alreadyAttempted ? (
            <button onClick={() => setShowScoreEntry(true)} className="flex-1 py-2 rounded-xl text-xs font-medium" style={{ background: 'var(--surface)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
              ✅ Mark Done
            </button>
          ) : (
            <div className="flex-1 py-2 rounded-xl text-xs font-medium text-center" style={{ background: '#10B98122', color: '#10B981' }}>
              ✓ Attempted
            </div>
          )}
        </div>

        {/* Score entry */}
        {showScoreEntry && (
          <div className="mt-3 p-3 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Enter your score (optional):</p>
            <div className="flex gap-2">
              <input type="number" min="0" max={paper.totalMarks} value={scoreInput}
                onChange={e => setScoreInput(e.target.value)}
                placeholder={`0 – ${paper.totalMarks}`}
                className="flex-1 px-3 py-1.5 rounded-lg text-sm outline-none"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }} />
              <button onClick={handleScoreSubmit} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}>Save</button>
              <button onClick={handleMarkAttempted} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'var(--border)', color: 'var(--text-muted)' }}>Skip</button>
            </div>
          </div>
        )}

        {/* Warnings */}
        {paper.exemptedNote && paper.exemptedNote.includes('EXEMPTED') && (
          <div className="mt-2 flex items-start gap-2 px-3 py-2 rounded-xl" style={{ background: '#F43F5E11', border: '1px solid #F43F5E33' }}>
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#F43F5E' }} />
            <p className="text-xs" style={{ color: '#F43F5E' }}>{paper.exemptedNote}</p>
          </div>
        )}
        {paper.isPredicted && paper.predictedBasis && (
          <div className="mt-2 flex items-start gap-2 px-3 py-2 rounded-xl" style={{ background: '#6366F111', border: '1px solid #6366F133' }}>
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#6366F1' }} />
            <p className="text-xs" style={{ color: '#6366F1' }}>{paper.predictedBasis}</p>
          </div>
        )}
      </div>

      {/* Paper Content */}
      <div className="px-4 py-6">
        <div className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <pre
            className="text-sm leading-relaxed whitespace-pre-wrap"
            dir={isRtl ? 'rtl' : 'ltr'}
            style={{
              color: 'var(--text)',
              fontFamily: isRtl ? "'Noto Nastaliq Urdu', serif" :
                (paper.script === 'devanagari' ? "'Noto Sans Devanagari', sans-serif" : "'Inter', sans-serif"),
              textAlign: isRtl ? 'right' : 'left',
              lineHeight: isRtl ? '2.2' : '1.7',
            }}
          >
            {paper.fullText}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function PaperView() {
  const [, params] = useRoute("/paper/:id");
  const paperId = params?.id || "";
  const paper = ALL_PAPERS.find(p => p.id === paperId);

  if (!paper) return (
    <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>
      <p>Paper not found.</p>
      <Link href="/papers" className="text-sm mt-2 inline-block" style={{ color: 'var(--accent)' }}>← Back</Link>
    </div>
  );

  return <PaperContent paper={paper} />;
}
