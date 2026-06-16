import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Flame, BookOpen, FileText, BarChart2, Settings, Zap, Timer, ClipboardList } from "lucide-react";
import { storage } from "../lib/storage";
import { computeReadiness, getReadinessLabel, getDaysUntilExam } from "../lib/readinessEngine";
import { SUBJECTS, getTotalChapters } from "../data/syllabusData";
import { ALL_BOARD_PAPERS } from "../data/allPapers";
import { PREDICTED_PAPERS_2026 } from "../data/predictedPapers";
import { ACHIEVEMENTS } from "../data/achievementsData";
import { isDoraActive, getDoraGreeting, getDoraHomeMessage, getDoraAchievement } from "../lib/doraMode";
import WeakTopicsAlert from "../components/WeakTopicsAlert";

function ProgressRing({ value, size = 80, stroke = 6, color = 'var(--accent)' }: { value: number; size?: number; stroke?: number; color?: string }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
    </svg>
  );
}

export default function HomeTab() {
  const [profile] = useState(storage.getProfile());
  const [readiness] = useState(computeReadiness());
  const [chapters] = useState(storage.getChapters());
  const [streak] = useState(storage.getStreak());
  const [achievements] = useState(storage.getAchievements());
  const [doraActive, setDoraActive] = useState(isDoraActive());
  const [doraGreeting, setDoraGreeting] = useState(getDoraGreeting());
  const [doraHomeMsg, setDoraHomeMsg] = useState(getDoraHomeMessage());

  useEffect(() => {
    const interval = setInterval(() => {
      setDoraActive(isDoraActive());
      setDoraGreeting(getDoraGreeting());
      setDoraHomeMsg(getDoraHomeMessage());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const days = getDaysUntilExam();
  const rl = getReadinessLabel(readiness.overall);
  const totalChapters = getTotalChapters();
  const doneChapters = SUBJECTS.reduce((acc, s) => {
    const sub = chapters[s.key] || {};
    return acc + Object.values(sub).filter(c => c.done).length;
  }, 0);
  const chapterPct = totalChapters > 0 ? Math.round((doneChapters / totalChapters) * 100) : 0;

  const pyqProgress = storage.getPyqProgress();
  const pyqDone = Object.values(pyqProgress).filter(p => p.attempted).length;
  const totalPapers = ALL_BOARD_PAPERS.length + PREDICTED_PAPERS_2026.length;

  const scores = storage.getScores();
  const avgScore = scores.length > 0
    ? Math.round(scores.slice(-5).reduce((a, s) => a + (s.score / s.maxMarks) * 100, 0) / Math.min(scores.length, 5))
    : 0;

  const glassStyle = {
    background: 'rgba(255,255,255,0.04)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.08)',
  };

  return (
    <div className="min-h-screen pb-4" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <div className="px-5 pt-10 pb-4 flex items-center justify-between">
        <div>
          {doraActive ? (
            <>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] font-bold tracking-widest" style={{ color: '#B388FF' }}>ix:x 🦆</span>
              </div>
              <h1 className="text-xl font-bold leading-tight" style={{ color: 'var(--text)' }}>{doraGreeting.main}</h1>
              <p className="text-xs mt-0.5" style={{ color: '#D6BCFA' }}>{doraGreeting.sub}</p>
            </>
          ) : (
            <>
              <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>
                {new Date().getHours() < 12 ? 'Good morning,' : new Date().getHours() < 17 ? 'Good afternoon,' : 'Good evening,'}
              </p>
              <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>{profile?.name || "Student"} 👋</h1>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <Flame className="w-3.5 h-3.5" style={{ color: '#F97316' }} />
            <span className="text-sm font-bold" style={{ color: 'var(--text)' }}>{streak.currentStreak}d</span>
          </div>
          <Link href="/settings">
            <div className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <Settings className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
            </div>
          </Link>
        </div>
      </div>

      <div className="px-4 space-y-4">

        {/* Mini Dora Home Card */}
        {doraActive && (
          <div className="rounded-3xl p-4 relative overflow-hidden" style={{
            background: 'linear-gradient(135deg, #1A1328ee, #24193Aee)',
            border: '1px solid #B388FF33',
            backdropFilter: 'blur(12px)',
          }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: 'radial-gradient(#B388FF20, transparent 70%)', filter: 'blur(8px)' }} />
            <div className="flex items-start gap-3">
              <div className="text-2xl flex-shrink-0 mt-0.5">💌</div>
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: '#B388FF' }}>Mini Dora Message</p>
                <p className="text-sm leading-snug font-medium" style={{ color: '#EDE9FF' }}>{doraHomeMsg}</p>
              </div>
            </div>
          </div>
        )}

        {/* Readiness Hero Card */}
        <div className="rounded-3xl p-5 relative overflow-hidden" style={{ ...glassStyle, background: `linear-gradient(135deg, var(--accent)22, var(--accent)08)`, border: '1px solid var(--accent)33' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Readiness Score</p>
              <div className="text-5xl font-black mb-1" style={{ color: 'var(--accent)' }}>{readiness.overall}%</div>
              <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{rl.label}</div>
              <div className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                {days > 0 ? `${days} days until exam` : 'Exam day!'}
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <ProgressRing value={readiness.overall} size={96} stroke={7} color="var(--accent)" />
              <div className="absolute text-lg font-bold" style={{ color: 'var(--accent)' }}>{readiness.overall}</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'Chapters', value: `${chapterPct}%` },
              { label: 'Accuracy', value: scores.length > 0 ? `${avgScore}%` : 'N/A' },
              { label: 'PYQs Done', value: `${pyqDone}` },
            ].map(item => (
              <div key={item.label} className="rounded-xl p-2 text-center" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="text-base font-bold" style={{ color: 'var(--text)' }}>{item.value}</div>
                <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Days Countdown + Target */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl p-4" style={glassStyle}>
            <div className="text-3xl font-black mb-1" style={{ color: '#F59E0B' }}>{days}</div>
            <div className="text-xs font-medium" style={{ color: 'var(--text)' }}>Days to Exam</div>
            <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>March 2027</div>
          </div>
          <div className="rounded-2xl p-4" style={glassStyle}>
            <div className="text-3xl font-black mb-1" style={{ color: '#10B981' }}>{profile?.target || 85}%</div>
            <div className="text-xs font-medium" style={{ color: 'var(--text)' }}>Your Target</div>
            <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Predicted: {Math.round((profile?.target || 85) * (readiness.overall / 100))}%
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-sm font-semibold px-1 mb-3" style={{ color: 'var(--text-muted)' }}>QUICK ACTIONS</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { href: "/study", icon: BookOpen, label: "Study", sub: `${doneChapters}/${totalChapters} chapters`, color: '#6366F1' },
              { href: "/papers", icon: FileText, label: "Papers", sub: `${pyqDone}/${totalPapers} done`, color: '#10B981' },
              { href: "/tests", icon: BarChart2, label: "Practice Tests", sub: "4 test types", color: '#F59E0B' },
              { href: "/focus", icon: Timer, label: "Focus Mode", sub: "Pomodoro timer", color: '#F43F5E' },
            ].map(({ href, icon: Icon, label, sub, color }) => (
              <Link key={href} href={href}>
                <div className="rounded-2xl p-4 flex flex-col gap-2" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${color}22` }}>
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{label}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{sub}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Smart Revision Banner */}
          <Link href="/revision">
            <div className="mt-3 rounded-2xl p-4 flex items-center gap-3" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#8B5CF622' }}>
                <ClipboardList className="w-5 h-5" style={{ color: '#8B5CF6' }} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Smart Revision</div>
                <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>85 concepts ranked by exam frequency</div>
              </div>
              <div className="text-xs px-2 py-1 rounded-lg font-medium" style={{ background: '#8B5CF622', color: '#8B5CF6' }}>New</div>
            </div>
          </Link>
        </div>

        {/* Subject Progress */}
        <div className="rounded-2xl p-4" style={glassStyle}>
          <h2 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>Subject Progress</h2>
          <div className="space-y-2.5">
            {SUBJECTS.slice(0, 6).map(s => {
              const sub = chapters[s.key] || {};
              const done = Object.values(sub).filter(c => c.done).length;
              const pct = s.chapters.length > 0 ? Math.round((done / s.chapters.length) * 100) : 0;
              return (
                <Link key={s.key} href={`/study/${s.key}`}>
                  <div className="flex items-center gap-3">
                    <div className="text-base w-7 text-center">{s.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>{s.name}</span>
                        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{done}/{s.chapters.length}</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: s.color }} />
                      </div>
                    </div>
                    <span className="text-xs font-bold w-8 text-right" style={{ color: pct > 60 ? '#10B981' : 'var(--text-muted)' }}>{pct}%</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Weak Topics Alert */}
        <WeakTopicsAlert />

        {/* Readiness Breakdown */}
        <div className="rounded-2xl p-4" style={glassStyle}>
          <h2 className="text-sm font-semibold mb-3 flex items-center justify-between" style={{ color: 'var(--text)' }}>
            Readiness Breakdown
            <Zap className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          </h2>
          <div className="space-y-2">
            {[
              { label: 'Chapters Done', value: readiness.chaptersCompleted, weight: '25%', color: '#6366F1' },
              { label: 'Test Accuracy', value: readiness.testAccuracy, weight: '30%', color: '#10B981' },
              { label: 'Revision', value: readiness.revisionConsistency, weight: '20%', color: '#F59E0B' },
              { label: 'Subject Coverage', value: readiness.subjectCoverage, weight: '15%', color: '#F43F5E' },
              { label: 'PYQ Completion', value: readiness.pyqCompletion, weight: '10%', color: '#8B5CF6' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2">
                <div className="text-[10px] w-28" style={{ color: 'var(--text-muted)' }}>{item.label}</div>
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                  <div className="h-full rounded-full" style={{ width: `${item.value}%`, background: item.color }} />
                </div>
                <div className="text-xs font-bold w-8 text-right" style={{ color: 'var(--text)' }}>{item.value}%</div>
                <div className="text-[9px] w-6 text-right" style={{ color: 'var(--text-muted)' }}>{item.weight}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {doraActive ? '🦆 Achievements' : 'Achievements'}
            </h2>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{achievements.length}/{ACHIEVEMENTS.length} unlocked</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {ACHIEVEMENTS.slice(0, 6).map(a => {
              const unlocked = achievements.some(u => u.id === a.id);
              const doraOverride = doraActive ? getDoraAchievement(a.id) : null;
              const displayIcon = doraOverride?.icon ?? a.icon;
              const displayTitle = doraOverride?.title ?? a.title;
              return (
                <div key={a.id} className="flex flex-col items-center gap-1" title={displayTitle}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{
                    background: unlocked ? 'var(--accent)22' : 'var(--border)',
                    opacity: unlocked ? 1 : 0.4,
                  }}>
                    {displayIcon}
                  </div>
                  <span className="text-[9px] text-center" style={{ color: 'var(--text-muted)', maxWidth: 44 }}>{displayTitle.split(' ')[0]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Streak Calendar */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Study Streak</h2>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4" style={{ color: '#F97316' }} />
              <span className="text-sm font-bold" style={{ color: '#F97316' }}>{streak.currentStreak} days</span>
            </div>
          </div>
          <div className="flex gap-2">
            {Array.from({ length: 7 }).map((_, i) => {
              const date = new Date(Date.now() - (6 - i) * 86400000).toISOString().split('T')[0];
              const studied = streak.studyDates.includes(date);
              const isToday = i === 6;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>
                    {['S','M','T','W','T','F','S'][new Date(date).getDay()]}
                  </div>
                  <div className="w-full aspect-square rounded-lg" style={{
                    background: studied ? 'var(--accent)' : 'var(--border)',
                    border: isToday ? '2px solid var(--accent)' : 'none',
                    opacity: studied ? 1 : 0.4,
                  }} />
                </div>
              );
            })}
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
            {doraActive
              ? (streak.currentStreak === 0 ? getDoraMissedMsg() : `Best: ${streak.longestStreak} days 🌸`)
              : `Best: ${streak.longestStreak} days`}
          </p>
        </div>
      </div>
    </div>
  );
}

function getDoraMissedMsg() {
  const msgs = [
    'Mini Dora 🦆 got distracted today. Let\'s continue tomorrow 😘',
    'Even turtles reach the finish line 🐢❤️ Keep going.',
  ];
  return msgs[Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % msgs.length];
}
