import { useState } from "react";
import { Link } from "wouter";
import { storage } from "../lib/storage";
import { THEMES, applyTheme, getThemeById } from "../lib/themes";
import { checkDoraPasscode, activateDora } from "../lib/doraMode";
import { ChevronLeft, Check, Lock, X, Sparkles } from "lucide-react";

export default function Settings() {
  const [themeId, setThemeId] = useState(storage.getTheme());
  const [profile, setProfile] = useState(storage.getProfile());
  const [name, setName] = useState(profile?.name || "");
  const [target, setTarget] = useState(profile?.target || 85);
  const [saved, setSaved] = useState(false);

  // Dora special feature passcode
  const [showDoraModal, setShowDoraModal]       = useState(false);
  const [doraInput, setDoraInput]               = useState("");
  const [doraError, setDoraError]               = useState(false);
  const [doraShake, setDoraShake]               = useState(false);
  const [doraActivated, setDoraActivated]       = useState(false);

  function handleThemeSelect(id: string) {
    setThemeId(id);
    applyTheme(getThemeById(id));
    storage.setTheme(id);
  }

  function handleSaveProfile() {
    if (profile) {
      storage.setProfile({ ...profile, name, target });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  function handleDoraPasscodeSubmit() {
    if (checkDoraPasscode(doraInput)) {
      activateDora();
      window.dispatchEvent(new CustomEvent('dora-activated'));
      setShowDoraModal(false);
      setDoraInput("");
      setDoraError(false);
      setDoraActivated(true);
    } else {
      setDoraError(true);
      setDoraShake(true);
      setTimeout(() => setDoraShake(false), 500);
      setDoraInput("");
    }
  }

  const glassCard = { background: 'var(--surface)', border: '1px solid var(--border)' };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <style>{`
        @keyframes shake { 0%,100%{transform:translateX(0);} 20%,60%{transform:translateX(-8px);} 40%,80%{transform:translateX(8px);} }
        @keyframes ob-fadein { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }
        @keyframes dora-pulse { 0%,100%{box-shadow:0 0 0 0 rgba(236,72,153,0);} 50%{box-shadow:0 0 20px 4px rgba(236,72,153,0.25);} }
      `}</style>

      {/* ── Dora Passcode Modal ── */}
      {showDoraModal && (
        <div style={{ position:'fixed', inset:0, zIndex:9000, background:'rgba(0,0,0,0.8)', backdropFilter:'blur(8px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'1.5rem' }}>
          <div style={{ width:'100%', maxWidth:340, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:24, padding:'28px 22px', animation:'ob-fadein 0.25s ease both' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 22 }}>🦆</span>
                <h2 className="text-base font-bold" style={{ color:'var(--text)' }}>Unlock Mini Dora Mode</h2>
              </div>
              <button onClick={() => { setShowDoraModal(false); setDoraInput(""); setDoraError(false); }} style={{ background:'none', border:'none', cursor:'pointer', padding:4 }}>
                <X className="w-5 h-5" style={{ color:'var(--text-muted)' }} />
              </button>
            </div>

            <p className="text-xs mb-5" style={{ color:'var(--text-muted)', lineHeight:1.6 }}>
              This is a special hidden experience. Enter the passcode to unlock.
            </p>

            <div style={{ animation: doraShake ? 'shake 0.4s ease' : 'none' }}>
              <input
                type="password"
                value={doraInput}
                onChange={e => { setDoraInput(e.target.value); setDoraError(false); }}
                onKeyDown={e => { if (e.key === 'Enter') handleDoraPasscodeSubmit(); }}
                placeholder="Enter passcode"
                autoFocus
                className="w-full px-4 py-3 rounded-xl text-sm outline-none mb-1"
                style={{
                  background: 'var(--bg)',
                  border: `1px solid ${doraError ? '#EF4444' : 'var(--border)'}`,
                  color: 'var(--text)',
                  letterSpacing: doraInput ? '0.25em' : 'normal',
                }}
              />
              {doraError && (
                <p className="text-xs mb-3" style={{ color:'#EF4444' }}>Incorrect passcode. Try again.</p>
              )}
            </div>

            <div className="flex gap-2 mt-4">
              <button onClick={() => { setShowDoraModal(false); setDoraInput(""); setDoraError(false); }}
                className="flex-1 py-3 rounded-xl text-sm font-medium"
                style={{ background:'var(--border)', color:'var(--text-muted)' }}>
                Cancel
              </button>
              <button onClick={handleDoraPasscodeSubmit}
                className="flex-1 py-3 rounded-xl text-sm font-medium"
                style={{ background:'linear-gradient(135deg,#EC4899,#A78BFA)', color:'#fff' }}>
                Unlock ♥️
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Header ── */}
      <div className="px-5 pt-10 pb-4">
        <Link href="/me">
          <div className="flex items-center gap-2 mb-5" style={{ color:'var(--text-muted)', cursor:'pointer' }}>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Profile</span>
          </div>
        </Link>

        {/* IX brand header */}
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:4 }}>
          <div style={{
            width:48, height:48, borderRadius:14, flexShrink:0,
            background:'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03))',
            backdropFilter:'blur(12px)',
            border:'1px solid rgba(255,255,255,0.12)',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 4px 20px rgba(99,102,241,0.2)',
          }}>
            <span style={{ fontSize:22, fontWeight:900, letterSpacing:'-0.06em', fontFamily:'system-ui,-apple-system,sans-serif', background:'linear-gradient(135deg,var(--text),var(--accent))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>IX</span>
          </div>
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:'var(--text)', letterSpacing:'-0.03em', fontFamily:'system-ui,-apple-system,sans-serif', lineHeight:1 }}>ix:x</div>
            <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>Settings ⚙️</div>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5 pb-8">

        {/* ── Profile ── */}
        <div className="rounded-2xl p-4" style={glassCard}>
          <h2 className="text-sm font-semibold mb-4" style={{ color:'var(--text)' }}>Profile</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium mb-1 block" style={{ color:'var(--text-muted)' }}>Your Name</label>
              <input value={name} onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{ background:'var(--bg)', border:'1px solid var(--border)', color:'var(--text)' }} />
            </div>
            <div>
              <label className="text-xs font-medium mb-1 block" style={{ color:'var(--text-muted)' }}>Target Percentage: {target}%</label>
              <input type="range" min={50} max={100} value={target} onChange={e => setTarget(parseInt(e.target.value))}
                className="w-full" style={{ accentColor:'var(--accent)' }} />
            </div>
            <button onClick={handleSaveProfile}
              className="w-full py-3 rounded-xl text-sm font-medium"
              style={{ background: saved ? '#10B981' : 'var(--accent)', color:'var(--accent-fg)' }}>
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* ── Theme ── */}
        <div className="rounded-2xl p-4" style={glassCard}>
          <h2 className="text-sm font-semibold mb-1" style={{ color:'var(--text)' }}>Theme</h2>
          <p className="text-xs mb-4" style={{ color:'var(--text-muted)' }}>Choose your app colour theme</p>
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

        {/* ── ✨ Special Features ── */}
        <div className="rounded-2xl p-4" style={glassCard}>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4" style={{ color:'var(--accent)' }} />
            <h2 className="text-sm font-semibold" style={{ color:'var(--text)' }}>Special Features</h2>
          </div>
          <p className="text-xs mb-4" style={{ color:'var(--text-muted)' }}>Hidden experiences for special users</p>

          <button
            onClick={() => { if (doraActivated) return; setShowDoraModal(true); }}
            className="w-full rounded-2xl p-4 text-left transition-all"
            style={{
              background: doraActivated
                ? 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(167,139,250,0.15))'
                : 'var(--bg)',
              border: `1px solid ${doraActivated ? 'rgba(236,72,153,0.4)' : 'var(--border)'}`,
              animation: doraActivated ? 'dora-pulse 2s ease-in-out infinite' : 'none',
              cursor: doraActivated ? 'default' : 'pointer',
            }}
          >
            <div className="flex items-center gap-3">
              <div style={{
                width:44, height:44, borderRadius:14, flexShrink:0,
                background: doraActivated
                  ? 'linear-gradient(135deg,#EC4899,#A78BFA)'
                  : 'linear-gradient(135deg,rgba(236,72,153,0.2),rgba(167,139,250,0.2))',
                border: `1px solid ${doraActivated ? 'transparent' : 'rgba(236,72,153,0.3)'}`,
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:22,
              }}>
                🦆
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold" style={{ color:'var(--text)' }}>Mini Dora Mode</p>
                  {!doraActivated && <Lock style={{ width:12, height:12, color:'var(--text-muted)' }} />}
                  {doraActivated && <span style={{ fontSize:10, fontWeight:700, color:'#EC4899', background:'rgba(236,72,153,0.15)', border:'1px solid rgba(236,72,153,0.3)', borderRadius:6, padding:'1px 6px' }}>ACTIVE ✓</span>}
                </div>
                <p className="text-xs" style={{ color:'var(--text-muted)' }}>
                  {doraActivated ? 'Session active — relaunch the app to see your Dora experience' : 'A special hidden experience. Passcode required.'}
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* ── About ── */}
        <div className="rounded-2xl p-4" style={glassCard}>
          <h2 className="text-sm font-semibold mb-3" style={{ color:'var(--text)' }}>About</h2>
          <div className="space-y-2 text-xs" style={{ color:'var(--text-muted)' }}>
            <div className="flex justify-between"><span>Brand</span><span style={{ color:'var(--text)', fontWeight:700 }}>IX · ix:x</span></div>
            <div className="flex justify-between"><span>Version</span><span style={{ color:'var(--text)' }}>1.0.0</span></div>
            <div className="flex justify-between"><span>Board</span><span style={{ color:'var(--text)' }}>Maharashtra SSC</span></div>
            <div className="flex justify-between"><span>Papers</span><span style={{ color:'var(--text)' }}>47 Board + 10 Predicted</span></div>
            <div className="flex justify-between"><span>Concepts</span><span style={{ color:'var(--text)' }}>85 across 6 subjects</span></div>
            <div className="flex justify-between"><span>Storage</span><span style={{ color:'var(--text)' }}>Local (your device only)</span></div>
          </div>
          <div className="mt-4 p-3 rounded-xl text-xs leading-relaxed" style={{ background:'var(--bg)', color:'var(--text-muted)' }}>
            🔒 All data is stored locally on your device. Nothing is sent to any server. Your progress and scores are private.
          </div>
        </div>

      </div>
    </div>
  );
}
