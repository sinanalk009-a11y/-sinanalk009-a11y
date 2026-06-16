import { useState } from "react";
import { Link } from "wouter";
import { storage } from "../lib/storage";
import { SUBJECTS } from "../data/syllabusData";
import { ACHIEVEMENTS } from "../data/achievementsData";
import { computeReadiness, getReadinessLabel } from "../lib/readinessEngine";
import { isDoraActive, getDoraAchievement } from "../lib/doraMode";
import { BarChart2, TrendingUp, Award, Settings, Download, Upload, Trash2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function MeTab() {
  const profile = storage.getProfile();
  const readiness = computeReadiness();
  const scores = storage.getScores();
  const achievements = storage.getAchievements();
  const streak = storage.getStreak();
  const chapters = storage.getChapters();
  const doraActive = isDoraActive();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const subjectData = SUBJECTS.map(s => {
    const sub = chapters[s.key] || {};
    const done = Object.values(sub).filter(c => c.done).length;
    const pct = Math.round((done / s.chapters.length) * 100);
    const subScores = scores.filter(sc => sc.subject === s.key);
    const avg = subScores.length > 0 ? Math.round(subScores.reduce((a, s) => a + s.score, 0) / subScores.length) : 0;
    return { name: s.name.split(' ')[0], pct, avg, icon: s.icon, color: s.color };
  });

  const recentScores = scores.slice(-10).map((s, i) => ({ name: `#${i + 1}`, score: s.score, subject: s.subject }));

  function handleExport() {
    const data: Record<string, unknown> = {};
    const keys = Object.keys(localStorage).filter(k => k.startsWith('ssc_'));
    keys.forEach(k => { try { data[k] = JSON.parse(localStorage.getItem(k) || ''); } catch { data[k] = localStorage.getItem(k); } });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ssc_prep_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  }

  function handleImport() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = e => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target?.result as string);
          Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)));
          window.location.reload();
        } catch { alert('Invalid backup file'); }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  function handleReset() {
    storage.clearAll();
    window.location.href = '/';
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="px-5 pt-10 pb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>
          {doraActive ? 'Me 🦆' : 'Me 👤'}
        </h1>
        <Link href="/settings">
          <div className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <Settings className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
          </div>
        </Link>
      </div>

      <div className="px-4 space-y-4">
        {/* Profile Card */}
        <div className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'var(--accent)22' }}>
              {doraActive ? '🦆' : (profile?.name?.[0]?.toUpperCase() || '👤')}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{profile?.name || 'Student'}</h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Target: {profile?.target || 85}% • March 2027</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-medium px-2 py-0.5 rounded-md" style={{ background: 'var(--accent)22', color: 'var(--accent)' }}>
                  {getReadinessLabel(readiness.overall).label}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-4">
            {[
              { label: 'Streak', value: `${streak.currentStreak}d`, emoji: '🔥' },
              { label: 'Tests', value: scores.length, emoji: '📝' },
              { label: 'Badges', value: achievements.length, emoji: '🏆' },
              { label: 'Readiness', value: `${readiness.overall}%`, emoji: '⚡' },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-2.5 text-center" style={{ background: 'var(--bg)' }}>
                <div className="text-lg">{s.emoji}</div>
                <div className="text-sm font-bold mt-0.5" style={{ color: 'var(--text)' }}>{s.value}</div>
                <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Score Trend Chart */}
        {recentScores.length > 0 && (
          <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}>
              <TrendingUp className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              Score Trend (Last {recentScores.length} Tests)
            </h2>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={recentScores} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 11 }}
                  formatter={(val: number) => [`${val}%`, 'Score']}
                />
                <Bar dataKey="score" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Subject Coverage */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}>
            <BarChart2 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            Subject Coverage
          </h2>
          <div className="space-y-2.5">
            {subjectData.map(s => (
              <div key={s.name} className="flex items-center gap-2">
                <span className="text-sm w-6 text-center">{s.icon}</span>
                <span className="text-xs w-16" style={{ color: 'var(--text-muted)' }}>{s.name}</span>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                  <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: s.color }} />
                </div>
                <span className="text-xs font-bold w-8 text-right" style={{ color: s.pct >= 80 ? '#10B981' : 'var(--text-muted)' }}>{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}>
            <Award className="w-4 h-4" style={{ color: '#F59E0B' }} />
            {doraActive ? '🦆 Achievements' : 'Achievements'} — {achievements.length}/{ACHIEVEMENTS.length} Unlocked
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {ACHIEVEMENTS.map(a => {
              const unlocked = achievements.some(u => u.id === a.id);
              const unlockedAt = achievements.find(u => u.id === a.id)?.unlockedAt;
              const doraOverride = doraActive ? getDoraAchievement(a.id) : null;
              const displayIcon = doraOverride?.icon ?? a.icon;
              const displayTitle = doraOverride?.title ?? a.title;
              const displayDesc = doraOverride?.description ?? a.description;
              return (
                <div key={a.id} className="rounded-xl p-3 flex items-start gap-3" style={{ background: 'var(--bg)', opacity: unlocked ? 1 : 0.45, border: `1px solid ${unlocked ? 'var(--accent)44' : 'var(--border)'}` }}>
                  <div className="text-2xl flex-shrink-0">{displayIcon}</div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{displayTitle}</p>
                    <p className="text-[10px] leading-tight" style={{ color: 'var(--text-muted)' }}>{displayDesc}</p>
                    {unlocked && unlockedAt && (
                      <p className="text-[9px] mt-0.5" style={{ color: 'var(--accent)' }}>
                        Unlocked {new Date(unlockedAt).toLocaleDateString()}
                      </p>
                    )}
                    {!doraOverride && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md mt-1 inline-block" style={{
                        background: a.rarity === 'legendary' ? '#F59E0B22' : a.rarity === 'epic' ? '#8B5CF622' : a.rarity === 'rare' ? '#6366F122' : 'var(--border)',
                        color: a.rarity === 'legendary' ? '#F59E0B' : a.rarity === 'epic' ? '#8B5CF6' : a.rarity === 'rare' ? '#6366F1' : 'var(--text-muted)',
                      }}>{a.rarity}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Data Management */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>Data Management</h2>
          <div className="space-y-2">
            <button onClick={handleExport} className="w-full flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <Download className="w-4 h-4" style={{ color: '#6366F1' }} />
              <span className="text-sm" style={{ color: 'var(--text)' }}>Export Backup</span>
            </button>
            <button onClick={handleImport} className="w-full flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <Upload className="w-4 h-4" style={{ color: '#10B981' }} />
              <span className="text-sm" style={{ color: 'var(--text)' }}>Import Backup</span>
            </button>
            {!showResetConfirm ? (
              <button onClick={() => setShowResetConfirm(true)} className="w-full flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)', border: '1px solid #F43F5E33' }}>
                <Trash2 className="w-4 h-4" style={{ color: '#F43F5E' }} />
                <span className="text-sm" style={{ color: '#F43F5E' }}>Reset All Data</span>
              </button>
            ) : (
              <div className="p-3 rounded-xl" style={{ background: '#F43F5E11', border: '1px solid #F43F5E33' }}>
                <p className="text-xs font-medium mb-2" style={{ color: '#F43F5E' }}>⚠️ This will delete ALL your data permanently. Are you sure?</p>
                <div className="flex gap-2">
                  <button onClick={handleReset} className="flex-1 py-2 rounded-lg text-xs font-bold" style={{ background: '#F43F5E', color: '#fff' }}>Yes, Reset</button>
                  <button onClick={() => setShowResetConfirm(false)} className="flex-1 py-2 rounded-lg text-xs font-medium" style={{ background: 'var(--border)', color: 'var(--text-muted)' }}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="h-6" />
    </div>
  );
}
