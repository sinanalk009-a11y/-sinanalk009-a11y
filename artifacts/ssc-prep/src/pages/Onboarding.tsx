import { useState } from "react";
import { storage, Profile } from "../lib/storage";
import { ChevronRight } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<'welcome' | 'setup'>('welcome');
  const [name, setName] = useState("");
  const [target, setTarget] = useState(85);
  const [examMonth, setExamMonth] = useState("3");

  function handleFinish() {
    const examDate = new Date(2027, parseInt(examMonth) - 1, 1).toISOString().split('T')[0];
    const profile: Profile = {
      name: name || "Student",
      target,
      examDate,
      mediumOfStudy: "english",
      weakSubjects: [],
      createdAt: new Date().toISOString(),
    };
    storage.setProfile(profile);
    storage.setOnboarded();
    onComplete();
  }

  if (step === 'welcome') {
    return (
      <div style={{ minHeight: '100vh', background: '#09090B', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <style>{`
          @keyframes ob-float1 { 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(18px,-28px) scale(1.06); } }
          @keyframes ob-float2 { 0%,100%{ transform:translate(0,0) scale(1); } 50%{ transform:translate(-22px,20px) scale(0.94); } }
          @keyframes ob-float3 { 0%,100%{ transform:translate(0,0); } 33%{ transform:translate(20px,18px); } 66%{ transform:translate(-12px,-22px); } }
          @keyframes ob-card-float { 0%,100%{ transform:translateY(0px); } 50%{ transform:translateY(-8px); } }
          @keyframes ob-glow { 0%,100%{ box-shadow:0 8px 40px rgba(99,102,241,0.18),0 0 0 1px rgba(255,255,255,0.08),inset 0 1px 0 rgba(255,255,255,0.12); } 50%{ box-shadow:0 12px 60px rgba(99,102,241,0.32),0 0 0 1px rgba(255,255,255,0.14),inset 0 1px 0 rgba(255,255,255,0.18); } }
          @keyframes ob-fadein  { from{opacity:0;transform:translateY(22px);} to{opacity:1;transform:translateY(0);} }
          @keyframes ob-fadein2 { from{opacity:0;transform:translateY(16px);} to{opacity:1;transform:translateY(0);} }
          @keyframes ob-fadein3 { from{opacity:0;transform:translateY(12px);} to{opacity:1;transform:translateY(0);} }
        `}</style>

        {/* Ambient orbs */}
        <div style={{ position: 'absolute', top: '5%', left: '8%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(#6366F122, transparent 70%)', animation: 'ob-float1 8s ease-in-out infinite', filter: 'blur(10px)' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(#8B5CF618, transparent 70%)', animation: 'ob-float2 10s ease-in-out infinite', filter: 'blur(14px)' }} />
        <div style={{ position: 'absolute', top: '45%', right: '8%', width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(#A78BFA1A, transparent 70%)', animation: 'ob-float3 12s ease-in-out infinite', filter: 'blur(8px)' }} />
        <div style={{ position: 'absolute', bottom: '25%', left: '4%', width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(#6366F115, transparent 70%)', animation: 'ob-float1 14s ease-in-out infinite reverse', filter: 'blur(12px)' }} />

        <div style={{ textAlign: 'center', maxWidth: 300, zIndex: 1 }}>

          {/* ── IX Glass Card ── */}
          <div style={{ animation: 'ob-card-float 4s ease-in-out infinite, ob-fadein 0.6s ease both' }}>
            <div style={{
              width: 140,
              height: 140,
              margin: '0 auto 24px',
              borderRadius: 32,
              background: 'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.15)',
              animation: 'ob-glow 3.5s ease-in-out infinite',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* inner highlight */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)', borderRadius: '32px 32px 0 0' }} />
              {/* reflection streak */}
              <div style={{ position: 'absolute', top: 12, left: 18, width: 28, height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 4, transform: 'rotate(-20deg)' }} />
              <span style={{
                fontSize: 72,
                fontWeight: 900,
                letterSpacing: '-0.06em',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                background: 'linear-gradient(145deg, #ffffff 0%, #A78BFA 50%, #6366F1 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1,
                position: 'relative',
                zIndex: 1,
              }}>
                IX
              </span>
            </div>
          </div>

          {/* ── Brand text hierarchy ── */}
          <div style={{ animation: 'ob-fadein2 0.7s ease 0.15s both' }}>
            <div style={{
              fontSize: 28,
              fontWeight: 900,
              color: '#FAFAFA',
              letterSpacing: '-0.03em',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              marginBottom: 6,
            }}>
              ix:x
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, color: '#A1A1AA', marginBottom: 4 }}>
              AI Study Companion
            </div>
            <div style={{ fontSize: 12, color: '#71717A', marginBottom: 28 }}>
              for Maharashtra SSC
            </div>
          </div>

          {/* ── Tags + CTA ── */}
          <div style={{ animation: 'ob-fadein3 0.7s ease 0.3s both' }}>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
              {['📚 47+ Board Papers', '📊 Readiness Score', '🔥 Streaks'].map(tag => (
                <span key={tag} style={{ fontSize: 11, color: '#A78BFA', background: '#6366F114', border: '1px solid #6366F133', borderRadius: 20, padding: '4px 10px' }}>{tag}</span>
              ))}
            </div>
            <button
              onClick={() => setStep('setup')}
              style={{
                width: '100%',
                padding: '16px 24px',
                borderRadius: 16,
                fontSize: 16,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: '0 4px 20px #6366F144',
              }}
            >
              Get Started
              <ChevronRight style={{ width: 18, height: 18 }} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-6" style={{ background: 'var(--bg)' }}>
      <style>{`
        @keyframes setup-fadein { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
      `}</style>
      <div className="flex-1 pt-8" style={{ animation: 'setup-fadein 0.5s ease both' }}>
        {/* IX logomark on setup screen */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
            border: '1px solid rgba(99,102,241,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: 'var(--accent)', letterSpacing: '-0.05em', fontFamily: 'system-ui, -apple-system, sans-serif' }}>IX</span>
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.03em', fontFamily: 'system-ui, -apple-system, sans-serif' }}>ix:x</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>AI Study Companion</div>
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text)' }}>Quick Setup</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Tell us a bit about yourself to personalise your experience.</p>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--text-muted)' }}>Your Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Student"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--text-muted)' }}>Target Percentage</label>
            <div className="flex items-center gap-4">
              <input type="range" min={60} max={100} value={target} onChange={e => setTarget(parseInt(e.target.value))} className="flex-1 accent-[var(--accent)]" />
              <div className="text-lg font-bold w-16 text-center px-3 py-2 rounded-xl" style={{ background: 'var(--surface)', color: 'var(--accent)' }}>{target}%</div>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--text-muted)' }}>Exam Month (2027)</label>
            <select value={examMonth} onChange={e => setExamMonth(e.target.value)} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}>
              <option value="2">February 2027</option>
              <option value="3">March 2027</option>
              <option value="4">April 2027</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button className="w-full py-4 rounded-2xl font-semibold text-base" style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }} onClick={handleFinish}>
          Start Studying 🚀
        </button>
        <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
          Built with code, powered by love ♥️ — <span style={{ color: 'var(--accent)', fontWeight: 700 }}>ix:x</span>
        </p>
      </div>
    </div>
  );
}
