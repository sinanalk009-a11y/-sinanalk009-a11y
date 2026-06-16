import { useState, useEffect } from "react";
import { Link } from "wouter";
import { storage } from "../lib/storage";
import { THEMES, applyTheme, getThemeById } from "../lib/themes";
import { checkDoraPasscode, activateDora } from "../lib/doraMode";
import { ChevronLeft, Check, Lock, X } from "lucide-react";

export default function Settings() {
  const [themeId, setThemeId] = useState(storage.getTheme());
  const [profile, setProfile] = useState(storage.getProfile());
  const [name, setName] = useState(profile?.name || "");
  const [target, setTarget] = useState(profile?.target || 85);
  const [saved, setSaved] = useState(false);
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState(false);
  const [passcodeShake, setPasscodeShake] = useState(false);
  const [pendingTheme, setPendingTheme] = useState<string | null>(null);

  function handleThemeSelect(id: string) {
    setThemeId(id);
    const theme = getThemeById(id);
    applyTheme(theme);
    storage.setTheme(id);
  }

  function handleThemeClick(id: string) {
    const theme = THEMES.find(t => t.id === id);
    if (theme?.passcodeProtected) {
      setPendingTheme(id);
      setPasscodeInput("");
      setPasscodeError(false);
      setShowPasscodeModal(true);
    } else {
      handleThemeSelect(id);
    }
  }

  function handlePasscodeSubmit() {
    if (checkDoraPasscode(passcodeInput)) {
      if (pendingTheme) {
        activateDora();
        handleThemeSelect(pendingTheme);
      }
      setShowPasscodeModal(false);
      setPasscodeInput("");
      setPasscodeError(false);
      setPendingTheme(null);
    } else {
      setPasscodeError(true);
      setPasscodeShake(true);
      setTimeout(() => setPasscodeShake(false), 500);
      setPasscodeInput("");
    }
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
      <style>{`
        @keyframes shake { 0%,100%{transform:translateX(0);} 20%,60%{transform:translateX(-8px);} 40%,80%{transform:translateX(8px);} }
      `}</style>

      {showPasscodeModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9000, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ width: '100%', maxWidth: 340, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: '24px 20px', animation: 'ob-fadein 0.25s ease both' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <h2 className="text-base font-bold" style={{ color: 'var(--text)' }}>Unlock Special Mode</h2>
              </div>
              <button onClick={() => setShowPasscodeModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                <X className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
              </button>
            </div>

            <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
              This theme requires a passcode. Enter it below to unlock.
            </p>

            <div style={{ animation: passcodeShake ? 'shake 0.4s ease' : 'none' }}>
              <input
                type="password"
                value={passcodeInput}
                onChange={e => { setPasscodeInput(e.target.value); setPasscodeError(false); }}
                onKeyDown={e => { if (e.key === 'Enter') handlePasscodeSubmit(); }}
                placeholder="Enter passcode"
                autoFocus
                className="w-full px-4 py-3 rounded-xl text-sm outline-none mb-1"
                style={{
                  background: 'var(--bg)',
                  border: `1px solid ${passcodeError ? '#EF4444' : 'var(--border)'}`,
                  color: 'var(--text)',
                  letterSpacing: passcodeInput ? '0.25em' : 'normal',
                }}
              />
              {passcodeError && (
                <p className="text-xs mb-3" style={{ color: '#EF4444' }}>Incorrect passcode. Try again.</p>
              )}
            </div>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setShowPasscodeModal(false)}
                className="flex-1 py-3 rounded-xl text-sm font-medium"
                style={{ background: 'var(--border)', color: 'var(--text-muted)' }}
              >
                Cancel
              </button>
              <button
                onClick={handlePasscodeSubmit}
                className="flex-1 py-3 rounded-xl text-sm font-medium"
                style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                Unlock
              </button>
            </div>
          </div>
        </div>
      )}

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

        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-1" style={{ color: 'var(--text)' }}>Theme</h2>
          <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>Choose your app colour theme</p>
          <div className="grid grid-cols-2 gap-2.5">
            {THEMES.map(t => (
              <button key={t.id} onClick={() => handleThemeClick(t.id)}
                className="rounded-2xl p-3 flex items-center gap-3 transition-all"
                style={{
                  background: t.passcodeProtected ? (themeId === t.id ? t.background : 'var(--bg)') : t.background,
                  border: `2px solid ${themeId === t.id ? t.accent : (t.passcodeProtected ? 'var(--border)' : t.border)}`,
                }}>
                <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: t.gradient }}>
                  {t.passcodeProtected && themeId !== t.id
                    ? <Lock style={{ width: 14, height: 14, color: '#fff' }} />
                    : null}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-xs font-semibold truncate" style={{ color: t.passcodeProtected ? (themeId === t.id ? t.text : 'var(--text)') : t.text }}>{t.name}</p>
                  <p className="text-[9px]" style={{ color: t.passcodeProtected ? (themeId === t.id ? t.textMuted : 'var(--text-muted)') : t.textMuted }}>{t.emoji}</p>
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

        <div className="rounded-2xl p-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>About</h2>
          <div className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <div className="flex justify-between"><span>App</span><span style={{ color: 'var(--text)' }}>0910 Labs SSC Prep</span></div>
            <div className="flex justify-between"><span>Version</span><span style={{ color: 'var(--text)' }}>1.0.0</span></div>
            <div className="flex justify-between"><span>Board</span><span style={{ color: 'var(--text)' }}>Maharashtra SSC</span></div>
            <div className="flex justify-between"><span>Papers</span><span style={{ color: 'var(--text)' }}>47 Board + 10 Predicted</span></div>
            <div className="flex justify-between"><span>Concepts</span><span style={{ color: 'var(--text)' }}>85 across 6 subjects</span></div>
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
