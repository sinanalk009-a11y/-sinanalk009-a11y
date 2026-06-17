import { useState } from "react";
import { DORA_THEMES, setDoraSubTheme, applyDoraTheme } from "../lib/doraMode";

interface Props {
  onPick: () => void;
}

export default function MiniDoraThemePicker({ onPick }: Props) {
  const [selected, setSelected] = useState('pink_dream');

  function handleSelect(id: string) {
    setSelected(id);
    setDoraSubTheme(id);
    applyDoraTheme();
  }

  function handleEnter() {
    setDoraSubTheme(selected);
    applyDoraTheme();
    onPick();
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#09090B', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', overflow: 'hidden' }}>
      <style>{`
        @keyframes dt-fadein { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
        @keyframes dt-float1 { 0%,100%{transform:translate(0,0);} 50%{transform:translate(16px,-24px);} }
        @keyframes dt-float2 { 0%,100%{transform:translate(0,0);} 50%{transform:translate(-20px,18px);} }
      `}</style>

      <div style={{ position:'absolute', top:'5%', left:'10%', width:180, height:180, borderRadius:'50%', background:'radial-gradient(#EC489920,transparent 70%)', animation:'dt-float1 8s ease-in-out infinite', filter:'blur(10px)' }} />
      <div style={{ position:'absolute', bottom:'10%', right:'8%', width:220, height:220, borderRadius:'50%', background:'radial-gradient(#A78BFA18,transparent 70%)', animation:'dt-float2 10s ease-in-out infinite', filter:'blur(14px)' }} />

      <div style={{ width: '100%', maxWidth: 340, zIndex: 1, animation: 'dt-fadein 0.5s ease both' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🌸</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#FAFAFA', letterSpacing: '-0.02em', marginBottom: 6 }}>
            Choose Your Dora Theme
          </h1>
          <p style={{ fontSize: 13, color: '#71717A' }}>Pick the vibe for this session</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
          {DORA_THEMES.map(t => {
            const active = selected === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleSelect(t.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 16px',
                  borderRadius: 16,
                  border: `2px solid ${active ? t.accent : 'rgba(255,255,255,0.08)'}`,
                  background: active
                    ? `linear-gradient(135deg, ${t.bg}22, ${t.surface}33)`
                    : 'rgba(255,255,255,0.04)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backdropFilter: 'blur(8px)',
                  textAlign: 'left',
                }}
              >
                {/* color swatch */}
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: t.gradient,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20,
                  boxShadow: active ? `0 4px 16px ${t.accent}44` : 'none',
                }}>
                  {t.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: active ? '#FAFAFA' : '#A1A1AA', marginBottom: 2 }}>
                    {t.name}
                    {t.id === 'pink_dream' && (
                      <span style={{ marginLeft: 6, fontSize: 9, fontWeight: 600, color: t.accent, background: `${t.accent}22`, border: `1px solid ${t.accent}44`, borderRadius: 6, padding: '1px 5px' }}>DEFAULT</span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: '#52525B' }}>{t.desc}</div>
                </div>
                {active && (
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: t.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleEnter}
          style={{
            width: '100%', padding: '16px', borderRadius: 16,
            fontSize: 15, fontWeight: 700, color: '#FFFFFF',
            background: 'linear-gradient(135deg, #EC4899, #A78BFA)',
            border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(236,72,153,0.35)',
          }}
        >
          Enter Mini Dora ♥️
        </button>
      </div>
    </div>
  );
}
