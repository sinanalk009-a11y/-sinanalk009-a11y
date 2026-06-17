import { useState } from "react";
import { ChevronDown, ChevronUp, Flame, TrendingUp, Star } from "lucide-react";
import { PYQ_SUBJECTS, type PYQSubject } from "../data/pyqQuestions";
import TortoiseSolution from "../components/TortoiseSolution";

function probabilityBadge(p?: number, rotationScore?: number) {
  const score = rotationScore ?? p ?? 0;
  if (score >= 95) return { label: "🔥 Must Do",    bg: "#F43F5E22", color: "#F43F5E" };
  if (score >= 90) return { label: "⚡ Very High",  bg: "#F59E0B22", color: "#F59E0B" };
  if (score >= 85) return { label: "✅ High",        bg: "#10B98122", color: "#10B981" };
  return              { label: "📌 Medium",          bg: "#6366F122", color: "#6366F1" };
}

interface QuestionMeta {
  id: string;
  year: string;
  question: string;
  topic: string;
  marks?: number;
  probability?: number;
  rotationScore?: number;
  rotationAnalysis?: string;
}

interface SolutionState {
  question: QuestionMeta;
  subject: string;
}

function QuestionCard({ q, subjectLabel }: { q: QuestionMeta; subjectLabel: string }) {
  const [expanded,   setExpanded]   = useState(false);
  const [solution,   setSolution]   = useState<SolutionState | null>(null);
  const badge = probabilityBadge(q.probability, q.rotationScore);
  const score = q.rotationScore ?? q.probability;

  return (
    <>
      {solution && (
        <TortoiseSolution
          question={{ ...solution.question, subject: solution.subject }}
          onClose={() => setSolution(null)}
        />
      )}

      <div className="rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <button className="w-full text-left p-4" onClick={() => setExpanded(e => !e)}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ background: "var(--accent)22", color: "var(--accent)" }}>
                  {q.year}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-md" style={{ background: "var(--border)", color: "var(--text-muted)" }}>
                  {q.topic}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md" style={{ background: badge.bg, color: badge.color }}>
                  {badge.label}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>{q.question}</p>
            </div>
            <div className="flex-shrink-0 flex flex-col items-center gap-0.5 ml-2">
              {score && (
                <div className="text-xs font-bold" style={{ color: badge.color }}>{score}%</div>
              )}
              {expanded
                ? <ChevronUp  className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
                : <ChevronDown className="w-4 h-4" style={{ color: "var(--text-muted)" }} />}
            </div>
          </div>
        </button>

        {/* 🐢 Get Solution button — always visible */}
        <div style={{ padding: '0 16px 14px' }}>
          <button
            onClick={e => { e.stopPropagation(); setSolution({ question: q, subject: subjectLabel }); }}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 12,
              border: '1px solid rgba(99,102,241,0.25)',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))',
              color: 'var(--accent)',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              transition: 'all 0.2s ease',
            }}
            onMouseOver={e => (e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99,102,241,0.16), rgba(139,92,246,0.16))')}
            onMouseOut={e => (e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))')}
          >
            <span>🐢</span>
            <span>Get Solution with Tortoise</span>
          </button>
        </div>

        {/* Rotation analysis (expanded) */}
        {expanded && q.rotationAnalysis && (
          <div className="px-4 pb-4">
            <div className="rounded-xl p-3" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>Rotation Analysis</span>
                {q.rotationScore && (
                  <span className="ml-auto text-xs font-bold" style={{ color: badge.color }}>Score: {q.rotationScore}</span>
                )}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{q.rotationAnalysis}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function SubjectPanel({ subject }: { subject: PYQSubject }) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ [subject.sections[0]?.title]: true });

  const toggleSection = (title: string) => {
    setOpenSections(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const totalQs  = subject.sections.reduce((acc, s) => acc + s.questions.length, 0);
  const mustDo   = subject.sections.flatMap(s => s.questions).filter(q => (q.rotationScore ?? q.probability ?? 0) >= 95).length;

  return (
    <div>
      <div className="flex items-center gap-3 px-5 py-3 mb-3">
        <span className="text-2xl">{subject.emoji}</span>
        <div>
          <h2 className="text-base font-bold" style={{ color: "var(--text)" }}>{subject.label}</h2>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{totalQs} questions · {mustDo} must-do</p>
        </div>
        {mustDo > 0 && (
          <div className="ml-auto flex items-center gap-1 px-2.5 py-1 rounded-full" style={{ background: "#F43F5E22" }}>
            <Flame className="w-3 h-3" style={{ color: "#F43F5E" }} />
            <span className="text-xs font-bold" style={{ color: "#F43F5E" }}>{mustDo}</span>
          </div>
        )}
      </div>

      <div className="px-4 space-y-3">
        {subject.sections.map(section => (
          <div key={section.title}>
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl mb-2"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <span className="text-xs font-semibold" style={{ color: "var(--text)" }}>{section.title}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{section.questions.length}q</span>
                {openSections[section.title]
                  ? <ChevronUp   className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
                  : <ChevronDown className="w-4 h-4" style={{ color: "var(--text-muted)" }} />}
              </div>
            </button>
            {openSections[section.title] && (
              <div className="space-y-2">
                {section.questions.map(q => (
                  <QuestionCard key={q.id} q={q} subjectLabel={subject.label} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PYQSection() {
  const [activeSubject, setActiveSubject] = useState(PYQ_SUBJECTS[0].key);
  const subject = PYQ_SUBJECTS.find(s => s.key === activeSubject)!;

  const totalMustDo = PYQ_SUBJECTS
    .flatMap(s => s.sections.flatMap(sec => sec.questions))
    .filter(q => (q.rotationScore ?? q.probability ?? 0) >= 95).length;

  return (
    <div className="min-h-screen pb-24" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <div className="px-5 pt-10 pb-3">
        <h1 className="text-xl font-bold" style={{ color: "var(--text)" }}>PYQ Bank 🔥</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Previous Year Questions · {totalMustDo} must-do · 🐢 AI solutions on every question</p>
      </div>

      {/* Legend */}
      <div className="mx-4 mb-4 p-3 rounded-2xl flex items-center gap-4 flex-wrap" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        {[
          { label: "🔥 Must Do",  desc: "95%+ rotation",  color: "#F43F5E" },
          { label: "⚡ Very High", desc: "90–95%",          color: "#F59E0B" },
          { label: "✅ High",      desc: "85–90%",          color: "#10B981" },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-1.5">
            <span className="text-xs font-semibold" style={{ color: item.color }}>{item.label}</span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{item.desc}</span>
          </div>
        ))}
        <div className="ml-auto flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
          <Star className="w-3 h-3" />
          <span>Tap card for analysis</span>
        </div>
      </div>

      {/* Subject Tabs */}
      <div className="flex gap-2 px-4 overflow-x-auto pb-2 scrollbar-hide mb-2">
        {PYQ_SUBJECTS.map(s => {
          const mustDo = s.sections.flatMap(sec => sec.questions).filter(q => (q.rotationScore ?? q.probability ?? 0) >= 95).length;
          return (
            <button
              key={s.key}
              onClick={() => setActiveSubject(s.key)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all flex-shrink-0"
              style={{
                background: activeSubject === s.key ? "var(--accent)" : "var(--surface)",
                color:      activeSubject === s.key ? "var(--accent-fg)" : "var(--text-muted)",
                border:     "1px solid var(--border)",
              }}
            >
              <span>{s.emoji}</span>
              <span>{s.label.split(" ")[0]}</span>
              {mustDo > 0 && (
                <span className="rounded-full text-[10px] font-bold px-1" style={{
                  background: activeSubject === s.key ? "rgba(255,255,255,0.25)" : "#F43F5E33",
                  color:      activeSubject === s.key ? "white" : "#F43F5E",
                }}>
                  {mustDo}🔥
                </span>
              )}
            </button>
          );
        })}
      </div>

      <SubjectPanel subject={subject} />
    </div>
  );
}
