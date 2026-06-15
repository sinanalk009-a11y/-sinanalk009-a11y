import { useState } from "react";
import { Link } from "wouter";
import { storage } from "../lib/storage";
import { SUBJECTS } from "../data/syllabusData";
import { FORMULAS } from "../data/formulasData";
import { WRITING_TEMPLATES } from "../data/writingTemplates";
import { PYQ_FREQUENCY, PYQ_PROBABILITY_COLOR } from "../data/pyqData";
import { BookOpen, CheckCircle2, Circle, ChevronRight, Search, Filter, Lightbulb, PenTool, Map } from "lucide-react";

type TabKey = 'subjects' | 'formulas' | 'writing' | 'pyqmap';

interface StudyTabProps {
  onSubjectChange?: (subjectKey: string | undefined) => void;
}

export default function StudyTab({ onSubjectChange }: StudyTabProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('subjects');
  const [search, setSearch] = useState("");
  const [formulaSubject, setFormulaSubject] = useState("algebra");
  const chapters = storage.getChapters();

  const tabs = [
    { key: 'subjects' as TabKey, label: 'Subjects', icon: BookOpen },
    { key: 'formulas' as TabKey, label: 'Formulas', icon: Lightbulb },
    { key: 'writing' as TabKey, label: 'Writing', icon: PenTool },
    { key: 'pyqmap' as TabKey, label: 'PYQ Map', icon: Map },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="px-5 pt-10 pb-3">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Study 📚</h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>All subjects, formulas & resources</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-5 mb-4 overflow-x-auto pb-1 scrollbar-hide">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all"
            style={{
              background: activeTab === key ? 'var(--accent)' : 'var(--surface)',
              color: activeTab === key ? 'var(--accent-fg)' : 'var(--text-muted)',
              border: '1px solid var(--border)',
            }}>
            <Icon className="w-3 h-3" />
            {label}
          </button>
        ))}
      </div>

      {/* Subjects */}
      {activeTab === 'subjects' && (
        <div className="px-4 space-y-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <Search className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search subjects or chapters..."
              className="flex-1 bg-transparent text-sm outline-none" style={{ color: 'var(--text)' }} />
          </div>
          {SUBJECTS.map(s => {
            const sub = chapters[s.key] || {};
            const done = Object.values(sub).filter(c => c.done).length;
            const pct = Math.round((done / s.chapters.length) * 100);
            const revised = Object.values(sub).filter(c => c.revised).length;
            if (search && !s.name.toLowerCase().includes(search.toLowerCase()) &&
              !s.chapters.some(c => c.name.toLowerCase().includes(search.toLowerCase()))) return null;
            return (
              <Link key={s.key} href={`/study/${s.key}`}>
                <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-2xl">{s.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{s.name}</span>
                        <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                      </div>
                      <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-1.5 flex-1 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: s.color }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: pct >= 80 ? '#10B981' : pct >= 50 ? 'var(--accent)' : 'var(--text-muted)' }}>{pct}%</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>✅ {done}/{s.chapters.length} done</span>
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>🔄 {revised} revised</span>
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{s.marks} marks</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Formulas */}
      {activeTab === 'formulas' && (
        <div className="px-4 space-y-3">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {['algebra', 'geometry', 'science1', 'science2'].map(sub => (
              <button key={sub} onClick={() => setFormulaSubject(sub)}
                className="px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap"
                style={{ background: formulaSubject === sub ? 'var(--accent)' : 'var(--surface)', color: formulaSubject === sub ? 'var(--accent-fg)' : 'var(--text-muted)', border: '1px solid var(--border)' }}>
                {sub === 'algebra' ? 'Algebra' : sub === 'geometry' ? 'Geometry' : sub === 'science1' ? 'Sci I' : 'Sci II'}
              </button>
            ))}
          </div>
          {FORMULAS.filter(f => f.subject === formulaSubject).map(f => (
            <div key={f.id} className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text)' }}>{f.title}</p>
              <div className="px-3 py-2 rounded-xl mb-2" style={{ background: 'var(--accent)11', border: '1px solid var(--accent)33' }}>
                <p className="text-sm font-mono font-medium" style={{ color: 'var(--accent)' }}>{f.formula}</p>
              </div>
              {f.example && <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>e.g. {f.example}</p>}
              <p className="text-[10px] mt-1.5 px-2 py-0.5 rounded-md inline-block" style={{ background: 'var(--border)', color: 'var(--text-muted)' }}>{f.chapter}</p>
            </div>
          ))}
        </div>
      )}

      {/* Writing Templates */}
      {activeTab === 'writing' && (
        <div className="px-4 space-y-3">
          <p className="text-xs pb-2" style={{ color: 'var(--text-muted)' }}>Board-format writing templates for all languages</p>
          {Object.entries(WRITING_TEMPLATES).map(([lang, templates]) => (
            <div key={lang}>
              <h3 className="text-xs font-bold uppercase mb-2 px-1" style={{ color: 'var(--text-muted)' }}>
                {lang === 'english' ? '🇬🇧 English' : lang === 'hindi' ? '🇮🇳 Hindi (हिंदी)' : lang === 'marathi' ? '📋 Marathi (मराठी)' : '✍️ Urdu (اردو)'}
              </h3>
              {templates.map((t, i) => (
                <TemplateCard key={i} template={t} lang={lang} />
              ))}
            </div>
          ))}
        </div>
      )}

      {/* PYQ Map */}
      {activeTab === 'pyqmap' && (
        <div className="px-4 space-y-4">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Chapter frequency based on 2019-2026 board papers. Focus on VERY HIGH probability chapters first.</p>
          {Object.entries(PYQ_FREQUENCY).map(([subject, chapters]) => (
            <div key={subject} className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <h3 className="text-sm font-semibold mb-3 capitalize" style={{ color: 'var(--text)' }}>
                {subject === 'algebra' ? '∑ Algebra' : subject === 'geometry' ? '△ Geometry' : subject === 'science2' ? '🔬 Science II' : subject === 'history' ? '🏛 History' : '🗺️ Geography'}
              </h3>
              <div className="space-y-2">
                {Object.entries(chapters).sort((a, b) => b[1].frequency - a[1].frequency).map(([ch, data]) => (
                  <div key={ch} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PYQ_PROBABILITY_COLOR[data.probability] }} />
                    <span className="text-xs flex-1 truncate" style={{ color: 'var(--text)' }}>{ch}</span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md" style={{ background: `${PYQ_PROBABILITY_COLOR[data.probability]}22`, color: PYQ_PROBABILITY_COLOR[data.probability] }}>{data.probability}</span>
                    <span className="text-[10px] font-bold w-6 text-right" style={{ color: 'var(--text-muted)' }}>{data.frequency}×</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="h-6" />
    </div>
  );
}

function TemplateCard({ template, lang }: { template: typeof WRITING_TEMPLATES.english[0]; lang: string }) {
  const [open, setOpen] = useState(false);
  const isRtl = lang === 'urdu';
  return (
    <div className="rounded-2xl mb-3 overflow-hidden" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <button className="w-full flex items-center justify-between p-4" onClick={() => setOpen(!open)}>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{template.type}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-md font-medium" style={{ background: 'var(--accent)22', color: 'var(--accent)' }}>{template.marks} marks</span>
        </div>
        <ChevronRight className="w-4 h-4 transition-transform" style={{ color: 'var(--text-muted)', transform: open ? 'rotate(90deg)' : '' }} />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3">
          {template.tips && (
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Tips</p>
              {template.tips.map((t, i) => <p key={i} className="text-xs" style={{ color: 'var(--text-muted)' }}>• {t}</p>)}
            </div>
          )}
          <div className="p-3 rounded-xl" style={{ background: 'var(--bg)' }}>
            <pre className="text-xs leading-relaxed whitespace-pre-wrap" dir={isRtl ? 'rtl' : 'ltr'} style={{
              color: 'var(--text)',
              fontFamily: isRtl ? "'Noto Nastaliq Urdu', serif" : 'inherit',
              textAlign: isRtl ? 'right' : 'left',
            }}>{template.format}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
