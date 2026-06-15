import { useState, useEffect } from "react";
import { Link } from "wouter";
import { storage } from "../lib/storage";
import { THEMES, applyTheme, getThemeById } from "../lib/themes";
import { ChevronLeft, Check, Moon, Sun, Zap } from "lucide-react";

export default function Settings() {
  const [themeId, setThemeId] = useState(storage.getTheme());
  const [profile, setProfile] = useState(storage.getProfile());
  const [name, setName] = useState(profile?.name || "");
  const [target, setTarget] = useState(profile?.target || 85);
  const [saved, setSaved] = useState(false);

  function handleThemeSelect(id: string) {
    setThemeId(id);
    const theme = getThemeById(id);
    applyTheme(theme);
    storage.setTheme(id);
  }

  function handleSaveProfile() {
    if (profile) {
      storage.setProfile({ ...profile, name, target });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="px-5 pt-10 pb-4">
        <Link href="/me">
          <div className="flex items-center gap-2 mb-4" style={{ color: 'var(--text-muted)' }}>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Profile</span>
          </div>
        </Link>
        <h1 className="text-xl font-bold" style={{ color: 'var(--text)' }}>Settings ⚙️</h1>
      </div>

      <div className="px-4 space-y-5 pb-8">
        {/* Profile */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Profile</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>Your Name</label>
              <input value={name} onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }} />
            </div>
            <div>
              <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>Target Percentage: {target}%</label>
              <input type="range" min={50} max={100} value={target} onChange={e => setTarget(parseInt(e.target.value))}
                className="w-full" style={{ accentColor: 'var(--accent)' }} />
            </div>
            <button onClick={handleSaveProfile}
              className="w-full py-3 rounded-xl text-sm font-medium"
              style={{ background: saved ? '#10B981' : 'var(--accent)', color: 'var(--accent-fg)' }}>
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Theme Picker */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>Theme</h2>
          <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>Choose your app color theme</p>
          <div className="grid grid-cols-2 gap-2.5">
            {THEMES.map(t => (
              <button key={t.id} onClick={() => handleThemeSelect(t.id)}
                className="rounded-2xl p-3 flex items-center gap-3 transition-all"
                style={{ background: t.background, border: `2px solid ${themeId === t.id ? t.accent : t.border}` }}>
                <div className="w-8 h-8 rounded-xl flex-shrink-0" style={{ background: t.gradient }} />
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-xs font-semibold truncate" style={{ color: t.text }}>{t.name}</p>
                  <p className="text-[9px]" style={{ color: t.textMuted }}>{t.emoji}</p>
                </div>
                {themeId === t.id && (
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: t.accent }}>
                    <Check className="w-3 h-3" style={{ color: t.accentForeground }} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>About</h2>
          <div className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <div className="flex justify-between"><span>App</span><span style={{ color: 'var(--text)' }}>0910 Labs SSC Prep</span></div>
            <div className="flex justify-between"><span>Version</span><span style={{ color: 'var(--text)' }}>1.0.0</span></div>
            <div className="flex justify-between"><span>Board</span><span style={{ color: 'var(--text)' }}>Maharashtra SSC</span></div>
            <div className="flex justify-between"><span>Papers</span><span style={{ color: 'var(--text)' }}>47 Board + 10 Predicted</span></div>
            <div className="flex justify-between"><span>Storage</span><span style={{ color: 'var(--text)' }}>Local (your device only)</span></div>
          </div>
          <div className="mt-4 p-3 rounded-xl text-xs leading-relaxed" style={{ background: 'var(--bg)', color: 'var(--text-muted)' }}>
            🔒 All data is stored locally on your device using your browser's localStorage. Nothing is sent to any server. Your progress, notes, and scores are private.
          </div>
        </div>
      </div>
    </div>
  );
}
