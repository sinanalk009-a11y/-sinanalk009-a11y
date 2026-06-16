import { useEffect } from "react";
import { dismissDoraWelcome } from "../lib/doraMode";

interface MiniDoraWelcomeProps {
  onDismiss: () => void;
}

export default function MiniDoraWelcome({ onDismiss }: MiniDoraWelcomeProps) {
  useEffect(() => {
    document.documentElement.style.setProperty('--bg', '#0F0B1A');
    document.documentElement.style.setProperty('--accent', '#B388FF');
    document.documentElement.style.setProperty('--accent-fg', '#0F0B1A');
    document.documentElement.style.setProperty('--surface', '#1A1328');
    document.documentElement.style.setProperty('--border', '#2D1F4A');
    document.documentElement.style.setProperty('--text', '#EDE9FF');
    document.documentElement.style.setProperty('--text-muted', '#9B8EC4');
  }, []);

  function handleDismiss() {
    dismissDoraWelcome();
    onDismiss();
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0F0B1A', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', overflow: 'hidden' }}>
      <style>{`
        @keyframes dora-float1 { 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(20px,-35px) scale(1.08); } }
        @keyframes dora-float2 { 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(-30px,25px) scale(0.92); } }
        @keyframes dora-float3 { 0%,100%{ transform:translate(0,0); } 33%{ transform:translate(25px,20px); } 66%{ transform:translate(-15px,-30px); } }
        @keyframes dora-pulse { 0%,100%{ box-shadow:0 0 40px #B388FF22,0 0 80px #9B59B622; } 50%{ box-shadow:0 0 60px #B388FF44,0 0 120px #D6BCFA33; } }
        @keyframes dora-duck { 0%,100%{ transform:scale(1) rotate(-5deg); } 50%{ transform:scale(1.12) rotate(5deg); } }
        @keyframes dora-fadein { from{opacity:0;transform:translateY(24px);} to{opacity:1;transform:translateY(0);} }
        @keyframes dora-fadein2 { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
        @keyframes dora-btn { 0%,100%{ background:#B388FF; box-shadow:0 0 0 0 #B388FF44; } 50%{ background:#C4A0FF; box-shadow:0 4px 20px #B388FF55; } }
      `}</style>

      <div style={{ position: 'absolute', top: '8%', left: '15%', width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(#B388FF18, transparent 70%)', animation: 'dora-float1 7s ease-in-out infinite', filter: 'blur(8px)' }} />
      <div style={{ position: 'absolute', bottom: '12%', right: '10%', width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(#D6BCFA14, transparent 70%)', animation: 'dora-float2 9s ease-in-out infinite', filter: 'blur(12px)' }} />
      <div style={{ position: 'absolute', top: '40%', right: '5%', width: 100, height: 100, borderRadius: '50%', background: 'radial-gradient(#F9A8D422, transparent 70%)', animation: 'dora-float3 11s ease-in-out infinite', filter: 'blur(6px)' }} />
      <div style={{ position: 'absolute', bottom: '30%', left: '5%', width: 130, height: 130, borderRadius: '50%', background: 'radial-gradient(#A7F3D018, transparent 70%)', animation: 'dora-float1 13s ease-in-out infinite reverse', filter: 'blur(10px)' }} />

      <div style={{ textAlign: 'center', maxWidth: 320, zIndex: 1 }}>
        <div style={{ fontSize: 72, marginBottom: 8, display: 'inline-block', animation: 'dora-duck 2.5s ease-in-out infinite' }}>
          🦆
        </div>

        <div style={{
          background: 'rgba(179,136,255,0.08)',
          backdropFilter: 'blur(20px)',
          border: '1px solid #B388FF33',
          borderRadius: 24,
          padding: '28px 32px',
          marginBottom: 28,
          animation: 'dora-pulse 4s ease-in-out infinite, dora-fadein 0.7s ease both',
        }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#B388FF', letterSpacing: '0.1em', marginBottom: 12, textTransform: 'uppercase' }}>
            Mini Dora Mode Active
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#EDE9FF', lineHeight: 1.25, marginBottom: 10, letterSpacing: '-0.02em' }}>
            This app was made<br />specifically for you. 💜
          </h1>
          <p style={{ fontSize: 14, color: '#9B8EC4', lineHeight: 1.65 }}>
            Same powerful SSC prep tools. Same papers and tests. But now the tone is personal — because you deserve an experience that feels like yours.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, animation: 'dora-fadein2 0.9s ease 0.2s both' }}>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
            {['Personalised Greetings 🌟', 'Special Vibes 🦆', 'Just for You 💜'].map(tag => (
              <span key={tag} style={{ fontSize: 11, color: '#B388FF', background: '#B388FF14', border: '1px solid #B388FF33', borderRadius: 20, padding: '4px 10px' }}>{tag}</span>
            ))}
          </div>

          <button
            onClick={handleDismiss}
            style={{
              width: '100%',
              padding: '16px 24px',
              borderRadius: 16,
              fontSize: 16,
              fontWeight: 700,
              color: '#0F0B1A',
              border: 'none',
              cursor: 'pointer',
              animation: 'dora-btn 2.5s ease-in-out infinite',
            }}
          >
            Let's Go! 🦆
          </button>
        </div>
      </div>
    </div>
  );
}
